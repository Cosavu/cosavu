"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { getTurnstileToken } from "@/lib/turnstile-client"

// ─── ASCII Token Compression Animation ────────────────────────────────────────

const COMP_FRAMES: string[][] = [
  [
    "> INPUT RECEIVED",
    "",
    "  \"Please could you kindly explain",
    "   in great detail what RAG is and",
    "   how it works, step by step,",
    "   if that makes sense at all...\"",
    "",
    "  TOKENS ─────────────── 847",
    "  STAN-1-Mini  scanning ·· |",
  ],
  [
    "> PARSING BLOCKS",
    "",
    "  [IDENTITY   ]  ✓ detected",
    "  [INSTRUCTION]  ✓ detected",
    "  [CONTEXT    ]  — none —",
    "  [CONSTRAINT ]  — none —",
    "",
    "  MESSINESS SCORE ───── 0.71",
    "  COMPRESSION TGT ───── 58%  /",
  ],
  [
    "> REWRITING",
    "",
    "  ── 'Please could you kindly'",
    "  ── 'in great detail'",
    "  ── 'if that makes sense'",
    "  ── 'at all'",
    "  ✓  intent preserved",
    "",
    "  COSAVU ENGINE  running ·· -",
  ],
  [
    "> GOVERNED & READY",
    "",
    "  \"Explain RAG pipeline.",
    "   Step by step.\"",
    "",
    "  INPUT   ──── 847  tokens",
    "  OUTPUT  ──── 354  tokens",
    "  SAVED   ──── 493  (58%)",
    "  LATENCY ────  14  ms    ✓",
  ],
]

const TICKERS = ["|", "/", "—", "\\"]

function TokenCompressionAnim() {
  const [frame, setFrame] = useState(0)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setTick((t) => {
        const next = t + 1
        if (next % 6 === 0) setFrame((f) => (f + 1) % COMP_FRAMES.length)
        return next
      })
    }, 250)
    return () => clearInterval(id)
  }, [])

  const lines = COMP_FRAMES[frame].map((l) => {
    const last = l[l.length - 1]
    if (last === "|" || last === "/" || last === "-" || last === "\\")
      return l.slice(0, -1) + TICKERS[tick % 4]
    return l
  })

  const isDone = frame === 3

  return (
    <div className="border border-border bg-background p-6 font-mono text-xs leading-relaxed">
      <div className="flex items-center gap-2 mb-5">
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground">token engine</span>
        <span className={`ml-auto size-2 rounded-full ${isDone ? "bg-[#3EFFFC]" : "bg-emerald-400 animate-pulse"}`} />
      </div>
      {lines.map((l, i) => (
        <div key={i} className={`whitespace-pre h-[1.4em] ${
          l.trimStart().startsWith(">") ? "text-foreground font-semibold" :
          l.includes("──") && l.includes("'") ? "text-red-400/70" :
          l.includes("✓") ? "text-[#3EFFFC]" :
          "text-muted-foreground"
        }`}>{l || " "}</div>
      ))}
    </div>
  )
}

// ─── Types ────────────────────────────────────────────────────────────────────

type PromptBlock = { block_type: string; content: string; original_tokens: number; optimized_tokens: number; is_compressed: boolean }
type PromptIR = { original_text: string; blocks: PromptBlock[]; total_original_tokens: number; total_optimized_tokens: number; latency_ms: number; optimization_notes?: string | null }
type Stats = { originalTokens: number; compressionPct: number; tokensSaved: number; tokensToLLM: number }
type ContextApiResponse = { ir: PromptIR; answer: string | null; vexaError: string | null; model: string; stats: Stats }
type ChatMessage = { role: "user" | "assistant"; content: string }

function formatPct(n: number) { return `${(n * 100).toFixed(1)}%` }

const demoSuggestions = [
  "I am building a production-grade RAG system and I would like you to walk me through the architectural decisions I need to make regarding chunking strategies, embedding model selection, and reranking pipelines.",
  "Could you write a Python function that performs intelligent debouncing of asynchronous calls, supporting both leading-edge and trailing-edge invocation modes with per-key tracking.",
  "Please provide a detailed comparison between retrieval-augmented generation and fine-tuning as strategies for adapting large language models to domain-specific use cases.",
]

// ─── Live Demo ────────────────────────────────────────────────────────────────

function LiveDemo() {
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [latest, setLatest] = useState<ContextApiResponse | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [messages, loading])

  async function submit(text?: string) {
    const value = (text ?? input).trim()
    if (!value || loading) return
    setInput("")
    const priorHistory = messages
    setMessages((m) => [...m, { role: "user", content: value }])
    setLoading(true)
    setError(null)
    try {
      const captchaToken = await getTurnstileToken()
      const res = await fetch("/api/contextapi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: value, history: priorHistory, captchaToken }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(typeof data?.error === "string" ? data.error : `HTTP ${res.status}`)
      } else {
        const resp = data as ContextApiResponse
        setLatest(resp)
        if (resp.answer) setMessages((m) => [...m, { role: "assistant", content: resp.answer as string }])
        else if (resp.vexaError) setError(resp.vexaError)
      }
    } catch (e) { setError(e instanceof Error ? e.message : "Request failed") }
    finally { setLoading(false) }
  }

  const hasChat = messages.length > 0
  const panelMeta = latest?.stats
    ? `${formatPct(latest.stats.compressionPct)} saved · ${latest.stats.tokensSaved.toLocaleString()} tokens`
    : "vexa-1 ready"

  return (
    <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20">
      <div className="mb-8 space-y-2">
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Live demo</p>
        <h2 className="font-mono text-2xl font-normal text-foreground">
          Paste a bloated prompt. Get it back <span className="bg-[#3EFFFC] text-black px-2 py-0.5">optimised</span>.
        </h2>
      </div>

      <div
        className="relative overflow-hidden border border-border bg-cover bg-center"
        style={{ backgroundImage: "url(/bg2.png)" }}
      >
        <div className="grid grid-cols-1 gap-4 p-6 sm:p-8 md:grid-cols-2 md:p-12 lg:p-16 xl:p-20">
          {/* Left: AI App */}
          <div className="flex h-[460px] lg:h-[600px] flex-col border border-border bg-background">
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
              <span className="font-mono text-xs text-foreground">AI App</span>
              {hasChat && (
                <button onClick={() => { setMessages([]); setLatest(null); setError(null) }}
                  className="font-mono text-[10px] uppercase tracking-wide text-muted-foreground hover:text-foreground transition-colors">
                  New chat
                </button>
              )}
            </div>
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-5">
              {!hasChat ? (
                <div className="flex h-full flex-col items-center justify-center gap-5">
                  <p className="font-mono text-xs text-muted-foreground">Try one of these bloated prompts</p>
                  <div className="w-full space-y-1.5">
                    {demoSuggestions.map((s) => (
                      <button key={s} onClick={() => submit(s)}
                        className="w-full text-left border border-border px-3 py-2.5 font-mono text-[11px] text-muted-foreground hover:border-foreground/40 hover:text-foreground transition-all duration-150"
                        title={s}>
                        {s.length > 80 ? s.slice(0, 77) + "…" : s}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  {messages.map((m, i) =>
                    m.role === "user" ? (
                      <div key={i} className="flex justify-end">
                        <div className="max-w-[85%] border border-border bg-foreground/3 px-3 py-2 font-mono text-xs text-foreground whitespace-pre-wrap">
                          {m.content}
                        </div>
                      </div>
                    ) : (
                      <div key={i} className="space-y-1.5">
                        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Vexa-1</p>
                        <div className="markdown-body text-xs leading-relaxed text-foreground">
                          <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content}</ReactMarkdown>
                        </div>
                      </div>
                    )
                  )}
                  {loading && (
                    <div className="space-y-1.5">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Vexa-1</p>
                      <p className="font-mono text-xs text-muted-foreground animate-pulse">thinking…</p>
                    </div>
                  )}
                  {error && <p className="font-mono text-xs text-red-500">{error}</p>}
                </div>
              )}
            </div>
            <div className="border-t border-border p-3">
              <input type="text" value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") submit() }}
                placeholder="Type a messy prompt…"
                className="w-full bg-transparent font-mono text-xs text-foreground outline-none placeholder:text-muted-foreground" />
              <div className="mt-3 flex items-center justify-between">
                <span className="font-mono text-[10px] text-muted-foreground">◆ vexa-1</span>
                <button onClick={() => submit()} disabled={loading}
                  className="flex size-6 items-center justify-center border border-border text-foreground hover:bg-foreground hover:text-background disabled:opacity-40 transition-all duration-150">
                  {loading ? "…" : "↑"}
                </button>
              </div>
            </div>
          </div>

          {/* Right: ContextAPI terminal */}
          <div className="flex h-[460px] lg:h-[600px] flex-col border border-border bg-foreground text-background">
            <div className="flex items-center justify-between border-b border-background/10 px-4 py-2.5">
              <span className="font-mono text-xs">ContextAPI</span>
              <span className="font-mono text-[10px] text-background/50">{panelMeta}</span>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              {loading || latest || error ? (
                <div className="space-y-1.5 font-mono text-[11px] leading-relaxed">
                  {loading ? (
                    <p className="text-background/50">&gt; optimising prompt…</p>
                  ) : error ? (
                    <>
                      <p className="text-red-300">&gt; error: {error}</p>
                      <p className="text-background/40">hint: verify api.cosavu.com is reachable</p>
                    </>
                  ) : latest?.ir && latest?.stats ? (
                    <>
                      <p className="text-background/40">// latest turn</p>
                      <p className="text-background/80">&gt; input&nbsp;&nbsp;{latest.stats.originalTokens.toLocaleString()} tokens</p>
                      {latest.ir.blocks.map((b, i) => (
                        <p key={i} className="text-background/60">
                          &gt; {b.block_type.toLowerCase()} block{b.is_compressed ? "  (compressed)" : ""}
                        </p>
                      ))}
                      <p className="text-background/80">&gt; output&nbsp;{latest.stats.tokensToLLM.toLocaleString()} tokens → vexa-1</p>
                      <p className="text-background/80">&gt; latency {latest.ir.latency_ms.toFixed(1)} ms</p>
                      <p className="pt-2 text-background font-semibold">
                        ✓ {latest.stats.tokensSaved.toLocaleString()} tokens saved ({formatPct(latest.stats.compressionPct)})
                      </p>
                      {latest.ir.optimization_notes && (
                        <p className="text-background/40">// {latest.ir.optimization_notes}</p>
                      )}
                    </>
                  ) : null}
                </div>
              ) : (
                <div className="flex h-full items-center justify-center">
                  <p className="font-mono text-xs text-background/30">awaiting prompt</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Pipeline steps ────────────────────────────────────────────────────────────

const steps = [
  { id: "01", label: "Parse", desc: "Every prompt is split into typed blocks — instructions, context, examples, constraints — by a rule-based lexer with heuristic fallback detection." },
  { id: "02", label: "Analyse", desc: "STAN-1-Mini, a trained RL policy, reads the prompt's structure and sets a compression target in under 5 ms — without adding any perceptible latency." },
  { id: "03", label: "Optimise", desc: "Each block is rewritten in parallel by Cosavu-hosted models guided by STAN's strategic signals. Instruction blocks are rewritten. Context blocks are heuristically compressed." },
  { id: "04", label: "Govern", desc: "PII is scrubbed. Token budgets are enforced. Injection vectors are sanitised. The clean prompt package is returned — ready for any LLM." },
]

function PipelineSteps() {
  const [active, setActive] = useState(0)
  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-start">
      <div>
        {steps.map((s, i) => (
          <button key={s.label} onClick={() => setActive(i)}
            className={`group w-full text-left flex items-center gap-5 px-5 py-4 border-l-2 transition-all duration-200 ${
              active === i ? "border-[#3EFFFC] bg-[#3EFFFC]/5" : "border-border hover:border-foreground/30 hover:bg-foreground/3"
            }`}>
            <span className={`font-mono text-[10px] tabular-nums w-5 shrink-0 transition-colors ${active === i ? "text-[#3EFFFC]" : "text-muted-foreground/50"}`}>
              {s.id}
            </span>
            <span className={`font-mono text-sm font-medium transition-colors ${active === i ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"}`}>
              {s.label}
            </span>
          </button>
        ))}
      </div>
      <div className="lg:pt-2">
        <p className="font-mono text-[10px] uppercase tracking-widest text-[#3EFFFC] mb-3">{steps[active].id} — {steps[active].label}</p>
        <p className="font-mono text-sm leading-relaxed text-muted-foreground">{steps[active].desc}</p>
      </div>
    </div>
  )
}

// ─── Page ──────────────────────────────────────────────────────────────────────

const capabilities = [
  { n: "01", title: "Cuts tokens, not meaning", body: "Filler words, passive voice, and redundant context are removed with surgical precision. Your intent arrives intact — your bill doesn't." },
  { n: "02", title: "Works with any model", body: "Drop ContextAPI in front of OpenAI, Anthropic, Google, or your own deployment. One endpoint, every provider." },
  { n: "03", title: "Governance built in", body: "PII scrubbing, token budget caps, and injection-vector sanitisation on every call — not an optional add-on." },
  { n: "04", title: "Adapts to complexity", body: "Light touch on clean prompts. Aggressive compression on messy ones. The STAN RL policy decides — not a static rule." },
]

export default function ContextAPIPage() {
  return (
    <div className="w-full bg-background">

      {/* ── Hero ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 pt-24 lg:pt-32 pb-24">
        <div className="max-w-2xl space-y-10">
          <div className="space-y-1">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              <Link href="/products" className="hover:text-foreground transition-colors">← Products</Link>
              <span className="mx-2 opacity-30">/</span>ContextAPI
            </p>
          </div>
          <h1 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.1] tracking-tight text-foreground">
            Every token is a cost.<br />
            <span className="bg-[#3EFFFC] text-black px-2 py-0.5">Cut the ones</span><br />
            that don&apos;t matter.
          </h1>
          <p className="font-mono text-sm leading-relaxed text-muted-foreground max-w-sm">
            ContextAPI sits between your app and any LLM. It compiles your prompt through the STAN-1-Mini RL engine and returns a leaner package — same intent, smaller bill.
          </p>
          <div className="flex gap-3">
            <Button size="sm" asChild><a href="https://console.cosavu.com">Get API key</a></Button>
            <Button size="sm" variant="outline" asChild><Link href="/pricing/contextapi">See pricing</Link></Button>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-3 divide-x divide-border border border-border max-w-lg">
          {[{ v: "45–50%", l: "token reduction" }, { v: "<300ms", l: "per call" }, { v: "any LLM", l: "provider-agnostic" }].map((s) => (
            <div key={s.l} className="px-6 py-5">
              <div className="font-mono text-xl font-normal text-foreground">{s.v}</div>
              <div className="font-mono text-[10px] uppercase tracking-wide text-muted-foreground mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Live Demo ── */}
      <LiveDemo />

      {/* ── Token bloat ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="grid grid-cols-1 gap-20 lg:grid-cols-2 items-center">
          <div className="space-y-6">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">The problem</p>
            <h2 className="font-mono text-3xl font-normal leading-tight text-foreground">
              Token bloat is<br /><span className="bg-[#3EFFFC] text-black px-2 py-0.5">invisible overhead</span><br />on every call.
            </h2>
            <p className="font-mono text-sm leading-relaxed text-muted-foreground">
              Most prompts sent to production LLMs contain 30–60% unnecessary content — filler phrases, redundant context, passive voice. You pay for every token whether it helps the model or not.
            </p>
          </div>
          <TokenCompressionAnim />
        </div>
      </section>

      {/* ── Pipeline ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="mb-16 space-y-4 max-w-lg">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">How it works</p>
          <h2 className="font-mono text-3xl font-normal text-foreground">
            One round trip.<br /><span className="bg-[#3EFFFC] text-black px-2 py-0.5">Four stages.</span>
          </h2>
          <p className="font-mono text-sm text-muted-foreground leading-relaxed">
            Every prompt passes through the same deterministic pipeline — parse, analyse, optimise, govern — before it reaches your LLM.
          </p>
        </div>
        <PipelineSteps />
      </section>

      {/* ── STAN ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="grid grid-cols-1 gap-20 lg:grid-cols-2 items-start">
          <div className="space-y-6">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">The intelligence behind every call</p>
            <h2 className="font-mono text-3xl font-normal text-foreground leading-snug">
              STAN-1-Mini —<br /><span className="bg-[#3EFFFC] text-black px-2 py-0.5">trained RL</span>, not heuristics.
            </h2>
            <p className="font-mono text-sm leading-relaxed text-muted-foreground">
              STAN-1-Mini is a production-trained reinforcement learning policy. It reads every incoming prompt, extracts structural signals, and decides how aggressively to compress — in under 5 ms on CPU.
            </p>
            <p className="font-mono text-sm leading-relaxed text-muted-foreground">
              Static rules treat every prompt the same. STAN adapts — light touch on concise prompts, aggressive on verbose ones. Falls back to calibrated defaults without interrupting the pipeline.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Compression target", detail: "10–90% per prompt, dynamically set by RL policy" },
              { label: "Messiness score", detail: "0–1 structural noise detection before optimisation" },
              { label: "Priority signal", detail: "Routes calls to cosavu-small, medium, or large tier" },
              { label: "Inference time", detail: "Under 5ms · CPU only · no GPU required" },
            ].map((item) => (
              <div key={item.label} className="border border-border p-5 hover:bg-foreground/3 transition-colors duration-150 cursor-default">
                <p className="font-mono text-xs font-semibold text-foreground mb-2">{item.label}</p>
                <p className="font-mono text-[11px] text-muted-foreground leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Capabilities ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="mb-16 flex items-end justify-between">
          <div className="space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Capabilities</p>
            <h2 className="font-mono text-3xl font-normal text-foreground">What ContextAPI does</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((c) => (
            <div key={c.title} className="flex flex-col gap-5 border border-border p-6 hover:bg-foreground/3 transition-colors duration-150 cursor-default">
              <span className="font-mono text-[10px] text-muted-foreground/50">{c.n}</span>
              <div className="space-y-2">
                <h3 className="font-mono text-sm font-semibold text-foreground leading-snug">{c.title}</h3>
                <p className="font-mono text-xs leading-relaxed text-muted-foreground">{c.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="border border-border p-16 flex flex-col items-center gap-6 text-center">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Get started</p>
          <h2 className="font-mono text-3xl font-normal text-foreground">
            Start cutting costs with <span className="bg-[#3EFFFC] text-black px-2 py-0.5">ContextAPI</span>.
          </h2>
          <p className="font-mono text-sm text-muted-foreground max-w-sm">
            Get an API key and start optimising in minutes. Drop in front of any LLM — no infrastructure to manage.
          </p>
          <div className="flex flex-wrap gap-3 mt-2">
            <Button size="sm" asChild><a href="https://console.cosavu.com">Get API key</a></Button>
            <Button size="sm" variant="outline" asChild><Link href="/pricing/contextapi">View pricing</Link></Button>
          </div>
        </div>
      </section>

    </div>
  )
}
