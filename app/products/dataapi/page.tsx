"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { getTurnstileToken } from "@/lib/turnstile-client"

// ─── ASCII Retrieval Scan Animation ───────────────────────────────────────────

const SCAN_FRAMES: string[][] = [
  [
    "> QUERY RECEIVED",
    "",
    "  \"how does context distillation work\"",
    "",
    "  SCANNING COSAVU INDEX",
    "  ████████░░░░░░░░░░░░░░░  32%",
    "",
    "  CANDIDATES FOUND ─────── ?",
    "  ENGRAM  waiting ·········· |",
  ],
  [
    "> COSAVU INDEX SCAN COMPLETE",
    "",
    "  CANDIDATES ───────────── 248",
    "",
    "  ENGRAM FILTER RUNNING:",
    "  0.94  chunk_0812  ██████████ ✓",
    "  0.87  chunk_1103  █████████░ ✓",
    "  0.71  chunk_0421  ███████░░░ ✓",
    "  SCORING ───────────────────── /",
  ],
  [
    "> FILTERING NOISE",
    "",
    "  0.94  chunk_0812  ██████████ ✓",
    "  0.87  chunk_1103  █████████░ ✓",
    "  0.71  chunk_0421  ███████░░░ ✓",
    "  0.23  chunk_0334  ██░░░░░░░░ ✗",
    "  0.18  chunk_0892  █░░░░░░░░░ ✗",
    "",
    "  RETAINED ──── 3 of 248  ···· -",
  ],
  [
    "> CONTEXT DISTILLED",
    "",
    "  \"Context distillation resolves",
    "   candidate evidence into a",
    "   single coherent context block",
    "   with direct answer synthesis.\"",
    "",
    "  TOKENS ──── 312  (budget: 512)",
    "  LATENCY ─── 188 ms          ✓",
  ],
]

const TICKERS = ["|", "/", "—", "\\"]

function RetrievalScanAnim() {
  const [frame, setFrame] = useState(0)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setTick((t) => {
        const next = t + 1
        if (next % 6 === 0) setFrame((f) => (f + 1) % SCAN_FRAMES.length)
        return next
      })
    }, 250)
    return () => clearInterval(id)
  }, [])

  const lines = SCAN_FRAMES[frame].map((l) => {
    const last = l[l.length - 1]
    if (last === "|" || last === "/" || last === "-" || last === "\\")
      return l.slice(0, -1) + TICKERS[tick % 4]
    return l
  })

  const isDone = frame === 3

  return (
    <div className="border border-border bg-background p-6 font-mono text-xs leading-relaxed">
      <div className="flex items-center gap-2 mb-5">
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground">retrieval engine</span>
        <span className={`ml-auto size-2 rounded-full ${isDone ? "bg-[#3EFFFC]" : "bg-emerald-400 animate-pulse"}`} />
      </div>
      {lines.map((l, i) => (
        <div key={i} className={`whitespace-pre h-[1.4em] ${
          l.trimStart().startsWith(">") ? "text-foreground font-semibold" :
          l.includes("✓") && l.includes("chunk") ? "text-[#3EFFFC]" :
          l.includes("✗") ? "text-red-400/60" :
          l.includes("✓") && !l.includes("chunk") ? "text-[#3EFFFC]" :
          "text-muted-foreground"
        }`}>{l || " "}</div>
      ))}
    </div>
  )
}

// ─── Types ────────────────────────────────────────────────────────────────────

type DataApiPipeline = {
  system: string; base_system: string; db_latency_ms: number; total_ms: number
  stan_active: boolean; stan_prefilled: boolean; candidate_count: number
  filtered_count: number; returned_count: number
  stan_evidence_count?: number | null; context_budget_tokens?: number | null
  context_tokens_estimate?: number | null
}
type DataApiResponse = {
  query: string; tenant: string
  results: { text: string; score?: number; tokens_estimate?: number }[]
  pipeline: DataApiPipeline; answer?: string | null
  stan_optimized_context?: string | null; final_context?: string | null
}
type ChatMessage = { role: "user" | "assistant"; content: string }

const demoSuggestions = [
  "What is Cosavu and what problem does it solve?",
  "How does ContextAPI reduce token usage?",
  "What's the difference between ContextAPI and DataAPI?",
]

// ─── Live Demo ────────────────────────────────────────────────────────────────

function LiveDemo() {
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [latest, setLatest] = useState<DataApiResponse | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [messages, loading])

  async function submit(text?: string) {
    const value = (text ?? input).trim()
    if (!value || loading) return
    setInput("")
    setMessages((m) => [...m, { role: "user", content: value }])
    setLoading(true)
    setError(null)
    try {
      const captchaToken = await getTurnstileToken()
      const res = await fetch("/api/dataapi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: value, captchaToken }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(typeof data?.error === "string" ? data.error : `HTTP ${res.status}`)
      } else {
        const resp = data as DataApiResponse
        setLatest(resp)
        const answer = resp.answer || "(no answer returned by DataAPI)"
        setMessages((m) => [...m, { role: "assistant", content: answer }])
      }
    } catch (e) { setError(e instanceof Error ? e.message : "Request failed") }
    finally { setLoading(false) }
  }

  const hasChat = messages.length > 0
  const panelMeta = latest
    ? `${latest.pipeline.candidate_count.toLocaleString()} candidates · ${latest.pipeline.returned_count} retained`
    : "awaiting query"

  return (
    <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20">
      <div className="mb-8 space-y-2">
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Live demo</p>
        <h2 className="font-mono text-2xl font-normal text-foreground">
          Ask the knowledge base. Get <span className="bg-[#3EFFFC] text-black px-2 py-0.5">distilled context</span>, not fragments.
        </h2>
      </div>

      <div
        className="relative overflow-hidden border border-border bg-cover bg-center"
        style={{ backgroundImage: "url(/bg3.png)" }}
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
                  <p className="font-mono text-xs text-muted-foreground">Ask the Cosavu knowledge base</p>
                  <div className="w-full space-y-1.5">
                    {demoSuggestions.map((s) => (
                      <button key={s} onClick={() => submit(s)}
                        className="w-full text-left border border-border px-3 py-2.5 font-mono text-[11px] text-muted-foreground hover:border-foreground/40 hover:text-foreground transition-all duration-150">
                        {s}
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
                        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">DataAPI</p>
                        <div className="markdown-body text-xs leading-relaxed text-foreground">
                          <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content}</ReactMarkdown>
                        </div>
                      </div>
                    )
                  )}
                  {loading && (
                    <div className="space-y-1.5">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">DataAPI</p>
                      <p className="font-mono text-xs text-muted-foreground animate-pulse">retrieving…</p>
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
                placeholder="Ask your data anything…"
                className="w-full bg-transparent font-mono text-xs text-foreground outline-none placeholder:text-muted-foreground" />
              <div className="mt-3 flex items-center justify-between">
                <span className="font-mono text-[10px] text-muted-foreground">◆ demo knowledge base</span>
                <button onClick={() => submit()} disabled={loading}
                  className="flex size-6 items-center justify-center border border-border text-foreground hover:bg-foreground hover:text-background disabled:opacity-40 transition-all duration-150">
                  {loading ? "…" : "↑"}
                </button>
              </div>
            </div>
          </div>

          {/* Right: DataAPI terminal */}
          <div className="flex h-[460px] lg:h-[600px] flex-col border border-border bg-foreground text-background">
            <div className="flex items-center justify-between border-b border-background/10 px-4 py-2.5">
              <span className="font-mono text-xs">DataAPI</span>
              <span className="font-mono text-[10px] text-background/50">{panelMeta}</span>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              {loading || latest || error ? (
                <div className="space-y-1.5 font-mono text-[11px] leading-relaxed">
                  {loading ? (
                    <p className="text-background/50">&gt; resolving entities across sources…</p>
                  ) : error ? (
                    <>
                      <p className="text-red-300">&gt; error: {error}</p>
                      <p className="text-background/40">hint: ensure DATAAPI_KEY is set and tenant is seeded</p>
                    </>
                  ) : latest ? (
                    <>
                      <p className="text-background/40">// latest query</p>
                      <p className="text-background/80">&gt; system&nbsp;&nbsp;&nbsp;{latest.pipeline.system} (base: {latest.pipeline.base_system})</p>
                      <p className="text-background/80">&gt; candidates {latest.pipeline.candidate_count.toLocaleString()}</p>
                      <p className="text-background/80">&gt; filtered&nbsp;&nbsp;{latest.pipeline.filtered_count.toLocaleString()}</p>
                      <p className="text-background/80">&gt; returned&nbsp;&nbsp;{latest.pipeline.returned_count.toLocaleString()} chunks</p>
                      {latest.pipeline.stan_active && (
                        <p className="text-background/60">&gt; STAN distillation on {latest.pipeline.stan_evidence_count ?? 0} evidence pieces</p>
                      )}
                      {latest.pipeline.context_tokens_estimate != null && (
                        <p className="text-background/80">&gt; context&nbsp;&nbsp;&nbsp;~{latest.pipeline.context_tokens_estimate.toLocaleString()} tokens → LLM</p>
                      )}
                      <p className="text-background/80">&gt; db latency {latest.pipeline.db_latency_ms.toFixed(1)} ms</p>
                      <p className="text-background/80">&gt; total&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{latest.pipeline.total_ms.toFixed(1)} ms</p>
                      <p className="pt-2 text-background font-semibold">✓ assembled context, returned to AI App</p>
                      {latest.final_context && (
                        <details className="pt-2">
                          <summary className="cursor-pointer text-background/50 hover:text-background transition-colors">
                            // final context — expand
                          </summary>
                          <div className="mt-2 max-h-60 overflow-y-auto border border-background/15 p-3 text-[10px] text-background/70 whitespace-pre-wrap leading-relaxed">
                            {latest.final_context}
                          </div>
                        </details>
                      )}
                    </>
                  ) : null}
                </div>
              ) : (
                <div className="flex h-full items-center justify-center">
                  <p className="font-mono text-xs text-background/30">awaiting query input</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Retrieval tiers ───────────────────────────────────────────────────────────

const tiers = [
  {
    id: "CAR-0",
    tagline: "Semantic search",
    desc: "Cosavu Store-backed vector search with per-tenant namespace isolation. Fast, reliable, and ideal for most document retrieval workloads where semantic similarity is the primary signal.",
    detail: ["Cosavu Store cosine similarity", "Per-tenant namespace isolation", "HNSW index", "Best for: notes, documents, unstructured text"],
  },
  {
    id: "CAR-1",
    tagline: "Smart re-ranking",
    desc: "Cosavu Index retrieval followed by the Engram filter — a 7-signal hybrid re-ranker. Near-duplicate passages are gated out before they reach your model.",
    detail: ["Cosavu Index inner-product retrieval", "Engram 7-signal re-ranker", "IDF weighting + bigram overlap", "Best for: production retrieval workloads"],
  },
  {
    id: "CAR-1.5",
    tagline: "Full distillation",
    desc: "CAR-1 retrieval + Jaccard deduplication + STAN-guided context distillation. Returns a single coherent context block and a direct answer — not a list of fragments.",
    detail: ["CAR-1 + Jaccard deduplication", "STAN-guided evidence distillation", "Answer synthesis pass", "Best for: question answering, agents"],
  },
]

function RetrievalTiers() {
  const [active, setActive] = useState(0)
  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-start">
      <div>
        {tiers.map((t, i) => (
          <button key={t.id} onClick={() => setActive(i)}
            className={`group w-full text-left flex items-center gap-5 px-5 py-5 border-l-2 transition-all duration-200 ${
              active === i ? "border-[#3EFFFC] bg-[#3EFFFC]/5" : "border-border hover:border-foreground/30 hover:bg-foreground/3"
            }`}>
            <span className={`font-mono text-xs font-semibold w-14 shrink-0 transition-colors ${active === i ? "text-[#3EFFFC]" : "text-muted-foreground/60 group-hover:text-foreground"}`}>{t.id}</span>
            <span className={`font-mono text-sm transition-colors ${active === i ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"}`}>{t.tagline}</span>
          </button>
        ))}
      </div>
      <div className="lg:pt-1 space-y-5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#3EFFFC] mb-3">{tiers[active].id} — {tiers[active].tagline}</p>
          <p className="font-mono text-sm leading-relaxed text-muted-foreground">{tiers[active].desc}</p>
        </div>
        <ul className="space-y-2">
          {tiers[active].detail.map((d) => (
            <li key={d} className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
              <span className="text-foreground shrink-0">›</span>{d}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

// ─── Page ──────────────────────────────────────────────────────────────────────

const capabilities = [
  { n: "01", title: "Multi-tenant isolation", body: "Every collection is namespaced to a tenant. Cosavu Index and Cosavu Store are completely isolated — one tenant's data never touches another's." },
  { n: "02", title: "Ingest anything", body: "Upload PDFs, DOCX, plain text, code files, PPTX, XLSX, and CSV. A universal parser extracts and chunks each file automatically." },
  { n: "03", title: "Context budget", body: "Returned chunks are trimmed to a configurable token budget using sentence-level extraction — your model never receives a truncated mid-thought." },
  { n: "04", title: "Safety on every query", body: "A moderation gate runs before retrieval. Harmful queries are blocked at the boundary before any data is accessed." },
]

const engramSignals = [
  { s: "Semantic similarity", w: "35%" },
  { s: "Lexical recall", w: "30%" },
  { s: "IDF recall", w: "18%" },
  { s: "Bigram overlap", w: "12%" },
  { s: "Lexical precision", w: "14%" },
  { s: "Exact match", w: "6%" },
  { s: "Rank prior", w: "2%" },
  { s: "Diversity gate", w: "22% novelty min" },
]

export default function DataAPIPage() {
  return (
    <div className="w-full bg-background">

      {/* ── Hero ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 pt-24 lg:pt-32 pb-24">
        <div className="max-w-2xl space-y-10">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            <Link href="/products" className="hover:text-foreground transition-colors">← Products</Link>
            <span className="mx-2 opacity-30">/</span>DataAPI
          </p>
          <h1 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.1] tracking-tight text-foreground">
            Your model gets<br />
            <span className="bg-[#3EFFFC] text-black px-2 py-0.5">context</span>,<br />
            not fragments.
          </h1>
          <p className="font-mono text-sm leading-relaxed text-muted-foreground max-w-sm">
            DataAPI indexes your knowledge base and returns distilled, query-relevant context to your LLM — three retrieval tiers, one endpoint, zero glue code.
          </p>
          <div className="flex gap-3">
            <Button size="sm" asChild><a href="https://console.cosavu.com">Get API key</a></Button>
            <Button size="sm" variant="outline" asChild><Link href="/pricing/dataapi">See pricing</Link></Button>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-3 divide-x divide-border border border-border max-w-lg">
          {[{ v: "95.2%", l: "search accuracy" }, { v: "60%", l: "token savings" }, { v: "<300ms", l: "query latency" }].map((s) => (
            <div key={s.l} className="px-6 py-5">
              <div className="font-mono text-xl font-normal text-foreground">{s.v}</div>
              <div className="font-mono text-[10px] uppercase tracking-wide text-muted-foreground mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Live Demo ── */}
      <LiveDemo />

      {/* ── RAG vs DataAPI ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="grid grid-cols-1 gap-20 lg:grid-cols-2 items-center">
          <div className="space-y-6">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">The problem with RAG</p>
            <h2 className="font-mono text-3xl font-normal leading-tight text-foreground">
              RAG returns chunks.<br />DataAPI returns <span className="bg-[#3EFFFC] text-black px-2 py-0.5">context</span>.
            </h2>
            <p className="font-mono text-sm leading-relaxed text-muted-foreground">
              Traditional RAG hands your model a bag of raw text fragments — similar-looking but unrelated, often redundant — and hopes it figures out the rest.
            </p>
            <p className="font-mono text-sm leading-relaxed text-muted-foreground">
              DataAPI resolves, re-ranks, deduplicates, and optionally distils the evidence into a single coherent block. The LLM gets what it needs. Nothing more.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 font-mono text-xs">
            <div className="space-y-2">
              <p className="text-[10px] uppercase tracking-wide text-muted-foreground mb-3">Traditional RAG</p>
              {["Fragment 1 …", "Fragment 2 …", "Fragment 2 (duplicate) …", "Fragment 3 …", "Fragment 4 (off-topic) …"].map((f, i) => (
                <div key={i} className={`text-[11px] px-3 py-2 border ${i === 2 || i === 4 ? "text-red-400/60 line-through border-red-200/60" : "text-muted-foreground border-border"}`}>
                  {f}
                </div>
              ))}
              <p className="text-[10px] text-red-400/60 mt-1">model receives noise</p>
            </div>
            <div className="space-y-2">
              <p className="text-[10px] uppercase tracking-wide text-muted-foreground mb-3">DataAPI CAR-1.5</p>
              <div className="text-[11px] px-3 py-2 border border-[#3EFFFC]/40 bg-[#3EFFFC]/5 text-foreground">
                Distilled context — coherent, deduplicated, targeted.
              </div>
              <div className="text-[11px] px-3 py-2 border border-[#3EFFFC]/40 bg-[#3EFFFC]/5 text-foreground">
                Direct answer synthesised from evidence.
              </div>
              <p className="text-[10px] text-[#3EFFFC] mt-1">model receives signal</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Retrieval tiers ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="mb-16 space-y-4 max-w-lg">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Retrieval systems</p>
          <h2 className="font-mono text-3xl font-normal text-foreground">
            Three tiers.<br /><span className="bg-[#3EFFFC] text-black px-2 py-0.5">One endpoint.</span>
          </h2>
          <p className="font-mono text-xs text-muted-foreground leading-relaxed">
            Pass <code className="text-foreground font-semibold">system: &quot;car-0&quot; | &quot;car-1&quot; | &quot;car-1.5&quot;</code> per query. Upgrade a single call without changing your integration.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 items-start">
          <RetrievalTiers />
          <RetrievalScanAnim />
        </div>
      </section>

      {/* ── Engram ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="grid grid-cols-1 gap-20 lg:grid-cols-2 items-start">
          <div className="space-y-6">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Inside CAR-1</p>
            <h2 className="font-mono text-3xl font-normal text-foreground leading-snug">
              The Engram filter —<br /><span className="bg-[#3EFFFC] text-black px-2 py-0.5">seven signals</span>, one score.
            </h2>
            <p className="font-mono text-sm leading-relaxed text-muted-foreground">
              Every candidate chunk is scored across semantic similarity, lexical recall, IDF weighting, bigram overlap, exact match, and rank prior. Diversity-aware gating then removes near-duplicate passages before they consume your context budget.
            </p>
            <p className="font-mono text-sm leading-relaxed text-muted-foreground">
              Chunks with zero query-term overlap are penalised 75%. Off-topic passages don&apos;t crowd out relevant ones even when the vector space is noisy.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {engramSignals.map((item) => (
              <div key={item.s} className="border border-border p-4 hover:bg-foreground/3 transition-colors duration-150 cursor-default">
                <p className="font-mono text-[11px] font-semibold text-foreground">{item.s}</p>
                <p className="font-mono text-[10px] mt-1.5 text-muted-foreground">{item.w}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Capabilities ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="mb-16 space-y-3">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Capabilities</p>
          <h2 className="font-mono text-3xl font-normal text-foreground">What DataAPI does</h2>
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
            Start retrieving with <span className="bg-[#3EFFFC] text-black px-2 py-0.5">DataAPI</span>.
          </h2>
          <p className="font-mono text-sm text-muted-foreground max-w-sm">
            Get a tenant key and connect your knowledge base in minutes. No infrastructure to manage.
          </p>
          <div className="flex flex-wrap gap-3 mt-2">
            <Button size="sm" asChild><a href="https://console.cosavu.com">Get API key</a></Button>
            <Button size="sm" variant="outline" asChild><Link href="/pricing/dataapi">View pricing</Link></Button>
          </div>
        </div>
      </section>

    </div>
  )
}
