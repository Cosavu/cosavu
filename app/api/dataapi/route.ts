import { NextResponse } from "next/server"
import { isAllowedOrigin } from "@/lib/allowed-origins"
import { clientIp, rateLimit, rateLimitHeaders } from "@/lib/rate-limit"
import { verifyTurnstileToken } from "@/lib/turnstile"

export const runtime = "nodejs"
export const maxDuration = 60

type Pipeline = {
  system: string
  base_system: string
  db_latency_ms: number
  total_ms: number
  stan_active: boolean
  stan_prefilled: boolean
  candidate_count: number
  filtered_count: number
  returned_count: number
  stan_evidence_count?: number | null
  context_budget_tokens?: number | null
  context_tokens_estimate?: number | null
}

type ResultChunk = {
  text: string
  score?: number
  tokens_estimate?: number
  original_tokens_estimate?: number
  context_reduced?: boolean
}

type QueryResponse = {
  query: string
  tenant: string
  results: ResultChunk[]
  pipeline: Pipeline
  answer?: string | null
  stan_optimized_context?: string | null
  final_context?: string | null
}

async function groqChat(
  apiKey: string,
  model: string,
  system: string,
  user: string,
  opts?: { temperature?: number; max_tokens?: number },
) {
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      temperature: opts?.temperature ?? 0.2,
      max_tokens: opts?.max_tokens ?? 1000,
      reasoning_format: "hidden",
    }),
    cache: "no-store",
  })
  if (!res.ok) return null
  const j = await res.json()
  return (j?.choices?.[0]?.message?.content as string) ?? null
}

export async function POST(req: Request) {
  if (!isAllowedOrigin(req)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  const limited = rateLimit(`dataapi:${clientIp(req)}`)
  if (!limited.ok) {
    return NextResponse.json(
      { error: "Too many requests. Try again shortly." },
      { status: 429, headers: rateLimitHeaders(limited) },
    )
  }

  const body = await req.json().catch(() => ({}))

  const captcha = await verifyTurnstileToken(body?.captchaToken, req)
  if (!captcha.ok) {
    return NextResponse.json({ error: captcha.error ?? "Captcha required" }, { status: 403 })
  }

  const query = typeof body?.query === "string" ? body.query.trim() : ""
  if (!query) {
    return NextResponse.json({ error: "Empty query" }, { status: 400 })
  }

  const base = process.env.DATAAPI_URL
  const apiKey = process.env.DATAAPI_KEY
  const collection = process.env.DATAAPI_COLLECTION || "default"
  const groqKey = process.env.GROQ_API_KEY
  const groqModel = process.env.GROQ_MODEL ?? "openai/gpt-oss-120b"

  if (!base) {
    return NextResponse.json({ error: "DATAAPI_URL is not set on the server" }, { status: 500 })
  }
  if (!apiKey) {
    return NextResponse.json(
      { error: "DATAAPI_KEY is not set on the server" },
      { status: 500 },
    )
  }

  // 1) DataAPI retrieval
  let data: QueryResponse
  try {
    const upstream = await fetch(`${base.replace(/\/$/, "")}/v2/query`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-Key": apiKey,
      },
      body: JSON.stringify({
        query,
        system: body?.system ?? "car-1.5",
        collection: body?.collection ?? collection,
        top_k: body?.top_k ?? 8,
        cosavu_candidates: body?.cosavu_candidates ?? 120,
        car1_threshold: body?.car1_threshold ?? 0.32,
        optimize_with_stan: body?.optimize_with_stan ?? true,
        reduce_context_tokens: true,
        context_budget_tokens: body?.context_budget_tokens ?? 1200,
        stan_evidence_k: body?.stan_evidence_k ?? 12,
      }),
      cache: "no-store",
    })

    if (!upstream.ok) {
      const text = await upstream.text()
      return NextResponse.json(
        { error: `DataAPI ${upstream.status}: ${text.slice(0, 300)}` },
        { status: 502 },
      )
    }

    data = (await upstream.json()) as QueryResponse
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? `DataAPI: ${e.message}` : "DataAPI request failed" },
      { status: 502 },
    )
  }

  // 2) Build a single coherent "final context" — collapse upstream chunks / raw
  //    fragments into one clean paragraph block, no CONTEXT N labels.
  const fragments =
    Array.isArray(data.results) && data.results.length > 0
      ? data.results.map((r) => r.text).filter(Boolean)
      : data.stan_optimized_context
        ? [data.stan_optimized_context]
        : []

  let finalContext: string | null = null
  if (groqKey && fragments.length > 0) {
    const distillSystem =
      "You are DataAPI's context assembler. Take the provided retrieved fragments and produce a single coherent context block — written as flowing prose, not labeled chunks. Preserve every fact, name, number, date, and technical detail exactly. Deduplicate redundant statements. Do not invent. Do not include preambles like 'Based on...'. Do not prefix with CONTEXT 1 / CONTEXT 2 — emit one unified passage. Use short paragraphs separated by blank lines."
    const distillUser = `QUERY: ${query}\n\nFRAGMENTS:\n${fragments
      .map((f, i) => `[${i + 1}] ${f}`)
      .join("\n\n")}`
    finalContext = await groqChat(groqKey, groqModel, distillSystem, distillUser, {
      temperature: 0.1,
      max_tokens: 1200,
    })
  }

  // Fallback: strip CONTEXT N labels from upstream string if Groq didn't help
  if (!finalContext) {
    if (data.stan_optimized_context) {
      finalContext = data.stan_optimized_context
        .replace(/^ACTION:[\s\S]*?\n(?=CONTEXT|FRAGMENT|QUERY)/m, "")
        .replace(/^QUERY:.*$/m, "")
        .replace(/CONTEXT \d+ \(score=[^)]+\):\s*/g, "\n\n")
        .replace(/FRAGMENT \d+:\s*/g, "\n\n")
        .trim()
    } else if (fragments.length > 0) {
      finalContext = fragments.join("\n\n")
    }
  }

  // 3) Synthesize the answer from the final context if upstream didn't.
  if (!data.answer && finalContext && groqKey) {
    const synthesized = await groqChat(
      groqKey,
      groqModel,
      "You are a precise assistant answering a user's question using ONLY the provided distilled context. If the context does not contain the answer, say so plainly. Use Markdown when it improves readability.",
      `Question: ${query}\n\nDistilled context:\n${finalContext}`,
      { temperature: 0.2, max_tokens: 1000 },
    )
    if (synthesized) data.answer = synthesized
  }

  data.final_context = finalContext
  return NextResponse.json(data)
}
