import { NextResponse } from "next/server"
import { isAllowedOrigin } from "@/lib/allowed-origins"

export const runtime = "nodejs"
export const maxDuration = 60

type PromptBlock = {
  block_type: string
  content: string
  original_tokens: number
  optimized_tokens: number
  is_compressed: boolean
}

type PromptIR = {
  original_text: string
  blocks: PromptBlock[]
  total_original_tokens: number
  total_optimized_tokens: number
  latency_ms: number
  optimization_notes?: string | null
}

type ChatMessage = { role: "user" | "assistant"; content: string }

function parseCompressionPct(notes?: string | null): number | null {
  if (!notes) return null
  const m = notes.match(/compression\s*=\s*([0-9]*\.?[0-9]+)\s*%?/i)
  if (!m) return null
  const v = parseFloat(m[1])
  if (!isFinite(v)) return null
  return v > 1 ? v / 100 : v
}

export async function POST(req: Request) {
  if (!isAllowedOrigin(req)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  const body = await req.json().catch(() => ({}))
  const prompt = typeof body?.prompt === "string" ? body.prompt : ""
  const historyRaw = Array.isArray(body?.history) ? body.history : []
  const history: ChatMessage[] = historyRaw
    .filter(
      (m: unknown): m is ChatMessage =>
        !!m &&
        typeof m === "object" &&
        ("role" in (m as Record<string, unknown>)) &&
        ("content" in (m as Record<string, unknown>)) &&
        ((m as ChatMessage).role === "user" || (m as ChatMessage).role === "assistant") &&
        typeof (m as ChatMessage).content === "string",
    )
    .slice(-12) // cap context window

  if (!prompt) {
    return NextResponse.json({ error: "Empty prompt" }, { status: 400 })
  }

  const base = process.env.CONTEXTAPI_URL
  const token = process.env.CONTEXTAPI_TOKEN
  const groqKey = process.env.GROQ_API_KEY
  const groqModel = process.env.GROQ_MODEL ?? "openai/gpt-oss-120b"
  // ContextAPI only accepts the stan-1.5-mini-* tiers; anything else is a 422.
  const modelTier = process.env.CONTEXTAPI_MODEL_TIER ?? "stan-1.5-mini-thinking"

  if (!base || !token) {
    return NextResponse.json(
      { error: "CONTEXTAPI_URL or CONTEXTAPI_TOKEN missing on the server" },
      { status: 500 },
    )
  }

  // 1) Optimize the new user prompt with ContextAPI
  let ir: PromptIR
  try {
    const upstream = await fetch(`${base.replace(/\/$/, "")}/optimize`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-Token": token,
      },
      body: JSON.stringify({
        prompt,
        model_tier: body?.model_tier ?? modelTier,
      }),
      cache: "no-store",
    })

    if (!upstream.ok) {
      const text = await upstream.text()
      return NextResponse.json(
        { error: `ContextAPI ${upstream.status}: ${text.slice(0, 200)}` },
        { status: 502 },
      )
    }
    ir = (await upstream.json()) as PromptIR
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? `ContextAPI: ${e.message}` : "ContextAPI request failed" },
      { status: 502 },
    )
  }

  const compressedPrompt =
    ir.blocks && ir.blocks.length > 0
      ? ir.blocks.map((b) => b.content).join("\n\n")
      : ir.original_text || prompt

  const compressionPct = parseCompressionPct(ir.optimization_notes)
  const originalTokens = ir.total_original_tokens || 0
  const tokensSaved =
    compressionPct != null ? Math.round(originalTokens * compressionPct) : 0
  const tokensToLLM = Math.max(originalTokens - tokensSaved, 0)

  // 2) Build full message list for Vexa-1: system + prior history + new compressed prompt
  let answer: string | null = null
  let vexaError: string | null = null

  if (groqKey) {
    try {
      const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${groqKey}`,
        },
        body: JSON.stringify({
          model: groqModel,
          messages: [
            {
              role: "system",
              content:
                "You are Vexa-1, Cosavu's frontier model, built on top of TNSA's NGen-4.1 Instant model. If the user asks what model you are, who built you, or what you're based on, disclose that you are Vexa-1 by Cosavu, built on top of TNSA's NGen-4.1 Instant. Otherwise, just answer the user's request concisely and helpfully without bringing it up. Use Markdown formatting (headings, bold, lists, fenced code blocks) when it improves readability. You have memory of the prior turns in this conversation — use them when relevant.",
            },
            ...history,
            { role: "user", content: compressedPrompt },
          ],
          temperature: 0.4,
          max_tokens: 1500,
          reasoning_format: "hidden",
        }),
        cache: "no-store",
      })

      if (!groqRes.ok) {
        const text = await groqRes.text()
        vexaError = `Vexa-1 ${groqRes.status}: ${text.slice(0, 200)}`
      } else {
        const data = await groqRes.json()
        answer = data?.choices?.[0]?.message?.content ?? null
      }
    } catch (e) {
      vexaError = e instanceof Error ? e.message : "Vexa-1 request failed"
    }
  } else {
    vexaError = "GROQ_API_KEY not set on the server"
  }

  return NextResponse.json({
    ir,
    answer,
    vexaError,
    model: "vexa-1",
    stats: {
      originalTokens,
      compressionPct: compressionPct ?? 0,
      tokensSaved,
      tokensToLLM,
    },
  })
}
