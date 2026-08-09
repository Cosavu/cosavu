import { NextResponse } from "next/server"
import { isAllowedOrigin } from "@/lib/allowed-origins"
import { compressionRatio, normalizePromptIR } from "@/lib/contextapi"
import { clientIp, rateLimit, rateLimitHeaders } from "@/lib/rate-limit"
import { verifyTurnstileToken } from "@/lib/turnstile"

export const runtime = "nodejs"
export const maxDuration = 60

type ChatMessage = { role: "user" | "assistant"; content: string }

export async function POST(req: Request) {
  if (!isAllowedOrigin(req)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  const limited = rateLimit(`contextapi:${clientIp(req)}`)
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
  const apiKey = process.env.COSAVU_API_KEY || process.env.CONTEXTAPI_TOKEN
  const groqKey = process.env.GROQ_API_KEY
  const groqModel = process.env.GROQ_MODEL ?? "openai/gpt-oss-120b"
  // ContextAPI only accepts the stan-1.5-mini-* tiers; anything else is a 422.
  const modelTier = process.env.CONTEXTAPI_MODEL_TIER ?? "stan-1.5-mini-thinking"

  if (!base || !apiKey) {
    return NextResponse.json(
      {
        error:
          "CONTEXTAPI_URL or COSAVU_API_KEY (or CONTEXTAPI_TOKEN) missing on the server",
      },
      { status: 500 },
    )
  }

  // 1) Optimize with cosavu-rust ContextAPI
  let upstreamJson: unknown
  try {
    const upstream = await fetch(`${base.replace(/\/$/, "")}/optimize`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-Token": apiKey,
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
    upstreamJson = await upstream.json()
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? `ContextAPI: ${e.message}` : "ContextAPI request failed" },
      { status: 502 },
    )
  }

  const ir = normalizePromptIR(upstreamJson, prompt)

  const compressedPrompt =
    ir.blocks.length > 0
      ? ir.blocks.map((b) => b.content).join("\n\n")
      : ir.original_text || prompt

  const compressionPct = compressionRatio(ir, upstreamJson)
  const originalTokens = ir.total_original_tokens || 0
  const tokensSaved = Math.round(originalTokens * compressionPct)
  const tokensToLLM = Math.max(originalTokens - tokensSaved, 0)

  // 2) Vexa-1 answer via Groq (unchanged)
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
      compressionPct,
      tokensSaved,
      tokensToLLM,
    },
  })
}
