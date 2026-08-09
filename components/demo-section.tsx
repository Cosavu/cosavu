"use client"

import { useEffect, useRef, useState } from "react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { getTurnstileToken } from "@/lib/turnstile-client"

type DemoKey = "contextapi" | "dataapi"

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

type Stats = {
  originalTokens: number
  compressionPct: number
  tokensSaved: number
  tokensToLLM: number
}

type ContextApiResponse = {
  ir: PromptIR
  answer: string | null
  vexaError: string | null
  model: string
  stats: Stats
}

type DataApiPipeline = {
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

type DataApiResponse = {
  query: string
  tenant: string
  results: { text: string; score?: number; tokens_estimate?: number }[]
  pipeline: DataApiPipeline
  answer?: string | null
  stan_optimized_context?: string | null
  final_context?: string | null
}

type ChatMessage = { role: "user" | "assistant"; content: string }

const contextSuggestions = [
  "I am building a production-grade retrieval-augmented generation system and I would like you to please walk me through, step by step in a very thorough manner, the architectural decisions I need to make regarding chunking strategies, embedding model selection, vector index configuration, reranking pipelines, and the various tradeoffs involved between latency, recall, and cost across different deployment scales — please assume I am familiar with the basics but want a deep dive into the non-obvious considerations that only show up in real production workloads.",
  "Could you please write me a comprehensive Python function that performs intelligent debouncing of asynchronous calls, taking into account the following requirements: it should support both leading-edge and trailing-edge invocation modes, allow per-key debouncing so that different argument signatures are tracked independently, expose a way to cancel pending invocations gracefully, integrate cleanly with asyncio without blocking the event loop, include thorough type hints and docstrings explaining every parameter and return value, and ideally include a brief usage example demonstrating how to apply it as a decorator.",
  "I would really appreciate it if you could provide me with a detailed and well-reasoned comparison between retrieval-augmented generation and fine-tuning as strategies for adapting large language models to domain-specific use cases. Please cover the following dimensions in depth: total cost of ownership over time, latency at inference time, freshness of information, ease of updates, observability and debuggability, hallucination risk, infrastructure requirements, and the specific situations in which one approach clearly dominates the other or where a hybrid approach makes the most sense.",
]

const dataSuggestions = [
  "What is Cosavu and what problem does it solve?",
  "How does ContextAPI reduce token usage?",
  "What's the difference between ContextAPI and DataAPI?",
]

function formatPct(n: number) {
  return `${(n * 100).toFixed(1)}%`
}

export function DemoSection() {
  const [active, setActive] = useState<DemoKey>("contextapi")
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [latestContext, setLatestContext] = useState<ContextApiResponse | null>(null)
  const [latestData, setLatestData] = useState<DataApiResponse | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  const suggestions = active === "contextapi" ? contextSuggestions : dataSuggestions
  const prompt = active === "contextapi" ? "Send a prompt" : "Ask a question"
  const inputPlaceholder =
    active === "contextapi" ? "What do you want the LLM to know?" : "Ask your data anything"
  const inputTag = active === "contextapi" ? "vexa-1" : "demo knowledge base"
  const panelTitle = active === "contextapi" ? "ContextAPI" : "DataAPI"
  const panelMeta =
    active === "contextapi"
      ? latestContext?.stats
        ? `compression — ${formatPct(latestContext.stats.compressionPct)} saved`
        : "vexa-1 ready"
      : latestData
        ? `${latestData.tenant} — ${latestData.pipeline.candidate_count.toLocaleString()} candidates`
        : "awaiting query"

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, loading])

  function pickTab(k: DemoKey) {
    setActive(k)
    setError(null)
    setLatestContext(null)
    setLatestData(null)
    setMessages([])
    setInput("")
  }

  async function runContextApi(text: string, history: ChatMessage[]) {
    setLoading(true)
    setError(null)
    try {
      const captchaToken = await getTurnstileToken()
      const res = await fetch("/api/contextapi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: text, history, captchaToken }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(typeof data?.error === "string" ? data.error : `HTTP ${res.status}`)
      } else {
        const resp = data as ContextApiResponse
        setLatestContext(resp)
        if (resp.answer) {
          setMessages((m) => [...m, { role: "assistant", content: resp.answer as string }])
        } else if (resp.vexaError) {
          setError(resp.vexaError)
        }
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Request failed")
    } finally {
      setLoading(false)
    }
  }

  async function runDataApi(text: string) {
    setLoading(true)
    setError(null)
    try {
      const captchaToken = await getTurnstileToken()
      const res = await fetch("/api/dataapi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: text, captchaToken }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(typeof data?.error === "string" ? data.error : `HTTP ${res.status}`)
      } else {
        const resp = data as DataApiResponse
        setLatestData(resp)
        const answer = resp.answer || "(no answer returned by DataAPI)"
        setMessages((m) => [...m, { role: "assistant", content: answer }])
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Request failed")
    } finally {
      setLoading(false)
    }
  }

  function handleSubmit(text?: string) {
    const value = (text ?? input).trim()
    if (!value || loading) return
    setInput("")
    if (active === "contextapi") {
      const priorHistory = messages
      setMessages((m) => [...m, { role: "user", content: value }])
      runContextApi(value, priorHistory)
    } else {
      setMessages((m) => [...m, { role: "user", content: value }])
      runDataApi(value)
    }
  }

  const hasRightOutput =
    active === "contextapi"
      ? loading || !!latestContext || !!error
      : loading || !!latestData || !!error
  const hasConversation = messages.length > 0

  return (
    <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20">
      {/* Tabs */}
      <div className="flex items-center gap-1 border border-border bg-background p-1 w-fit">
        {(["contextapi", "dataapi"] as DemoKey[]).map((k) => {
          const isActive = active === k
          return (
            <button
              key={k}
              onClick={() => pickTab(k)}
              suppressHydrationWarning
              className={
                "px-3 py-1.5 font-mono text-xs transition-colors " +
                (isActive
                  ? "bg-foreground text-background"
                  : "bg-background text-muted-foreground hover:text-foreground")
              }
            >
              {k === "contextapi" ? "ContextAPI" : "DataAPI"}
            </button>
          )
        })}
      </div>

      {/* Demo frame */}
      <div
        className="mt-4 relative overflow-hidden border border-border bg-cover bg-center"
        style={{ backgroundImage: "url(/bg1.png)" }}
      >
        <div className="relative grid grid-cols-1 gap-4 p-5 sm:gap-6 sm:p-8 md:grid-cols-2 md:p-12 lg:p-16 xl:p-20">
          {/* Left: AI App */}
          <div className="flex h-[420px] sm:h-[480px] lg:h-[640px] flex-col border border-border bg-background">
            <div className="flex items-center justify-between border-b border-border px-3 py-2">
              <span className="font-mono text-xs text-foreground">AI App</span>
              {hasConversation ? (
                <button
                  onClick={() => {
                    setMessages([])
                    setLatestContext(null)
                    setLatestData(null)
                    setError(null)
                  }}
                  className="font-mono text-[10px] uppercase tracking-wide text-muted-foreground hover:text-foreground"
                >
                  New chat
                </button>
              ) : null}
            </div>
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 py-6">
              {!hasConversation ? (
                <div className="flex h-full flex-col items-center justify-center gap-4">
                  <p className="font-mono text-sm text-foreground">{prompt}</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {suggestions.map((s) => (
                      <button
                        key={s}
                        onClick={() => handleSubmit(s)}
                        suppressHydrationWarning
                        className="max-w-xs truncate rounded-full border border-border bg-background px-3 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                        title={s}
                      >
                        {s.length > 60 ? s.slice(0, 57) + "…" : s}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((m, i) =>
                    m.role === "user" ? (
                      <div key={i} className="flex justify-end">
                        <div className="max-w-[85%] border border-border bg-muted px-3 py-2 font-mono text-xs text-foreground whitespace-pre-wrap">
                          {m.content}
                        </div>
                      </div>
                    ) : (
                      <div key={i} className="flex justify-start">
                        <div className="w-full max-w-[95%] space-y-1">
                          <div className="font-mono text-[10px] uppercase tracking-wide text-muted-foreground">
                            {active === "contextapi" ? "Vexa-1" : "DataAPI"}
                          </div>
                          <div className="markdown-body text-xs leading-relaxed text-foreground">
                            <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content}</ReactMarkdown>
                          </div>
                        </div>
                      </div>
                    ),
                  )}

                  {loading ? (
                    <div className="flex justify-start">
                      <div className="w-full max-w-[95%] space-y-1">
                        <div className="font-mono text-[10px] uppercase tracking-wide text-muted-foreground">
                          {active === "contextapi" ? "Vexa-1" : "DataAPI"}
                        </div>
                        <div className="font-mono text-xs text-muted-foreground">
                          {active === "contextapi" ? "thinking…" : "retrieving…"}
                        </div>
                      </div>
                    </div>
                  ) : null}

                  {error ? (
                    <div className="flex justify-start">
                      <div className="font-mono text-xs text-red-600">{error}</div>
                    </div>
                  ) : null}
                </div>
              )}
            </div>
            {/* Input bar */}
            <div className="m-3 border border-border bg-background p-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSubmit()
                }}
                placeholder={inputPlaceholder}
                suppressHydrationWarning
                className="w-full bg-transparent font-mono text-xs text-foreground outline-none placeholder:text-muted-foreground"
              />
              <div className="mt-3 flex items-center justify-between">
                <span className="font-mono text-[11px] text-foreground">◆ {inputTag}</span>
                <button
                  onClick={() => handleSubmit()}
                  disabled={loading}
                  suppressHydrationWarning
                  className="flex size-6 items-center justify-center border border-border bg-background text-muted-foreground transition-colors hover:bg-foreground hover:text-background disabled:opacity-50"
                  aria-label="Send"
                >
                  {loading ? "…" : "↑"}
                </button>
              </div>
            </div>
          </div>

          {/* Right: terminal panel */}
          <div className="flex h-[420px] sm:h-[480px] lg:h-[640px] flex-col border border-border bg-foreground text-background">
            <div className="flex items-center justify-between border-b border-background/15 px-3 py-2">
              <span className="font-mono text-xs">{panelTitle}</span>
              <span className="font-mono text-[10px] text-background/60">{panelMeta}</span>
            </div>
            <div className="m-3 flex-1 overflow-y-auto border border-dashed border-background/20 p-4">
              {hasRightOutput ? (
                <div className="space-y-1.5 font-mono text-[11px] leading-relaxed text-background/90">
                  {active === "contextapi" ? (
                    loading ? (
                      <div className="text-background/60">&gt; optimizing prompt for vexa-1…</div>
                    ) : error ? (
                      <ErrorBlock error={error} hint="verify api.cosavu.com is reachable" />
                    ) : latestContext?.ir && latestContext.stats ? (
                      <ContextApiResult ir={latestContext.ir} stats={latestContext.stats} />
                    ) : null
                  ) : loading ? (
                    <div className="text-background/60">&gt; resolving entities across sources…</div>
                  ) : error ? (
                    <ErrorBlock
                      error={error}
                      hint="ensure DATAAPI_KEY is set and the tenant is seeded with public data"
                    />
                  ) : latestData ? (
                    <DataApiResult data={latestData} />
                  ) : null}
                </div>
              ) : (
                <div className="flex h-full items-center justify-center">
                  <p className="font-mono text-xs text-background/40">
                    {active === "contextapi" ? "awaiting prompt" : "awaiting query input"}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ErrorBlock({ error, hint }: { error: string; hint: string }) {
  return (
    <div className="space-y-1.5">
      <div className="text-red-300">&gt; error: {error}</div>
      <div className="text-background/40">hint: {hint}</div>
    </div>
  )
}

function ContextApiResult({ ir, stats }: { ir: PromptIR; stats: Stats }) {
  return (
    <div className="space-y-1.5">
      <div className="text-background/60">// latest turn</div>
      <div>&gt; input  {stats.originalTokens.toLocaleString()} tokens</div>
      {ir.blocks.map((b, i) => (
        <div key={i} className="text-background/80">
          &gt; {b.block_type.toLowerCase()} block{b.is_compressed ? "  (compressed)" : ""}
        </div>
      ))}
      <div>
        &gt; output {stats.tokensToLLM.toLocaleString()} tokens → vexa-1
      </div>
      <div>&gt; latency {ir.latency_ms.toFixed(1)} ms</div>
      <div className="pt-1 text-background">
        ✓ {stats.tokensSaved.toLocaleString()} tokens saved ({formatPct(stats.compressionPct)})
      </div>
      {ir.optimization_notes ? (
        <div className="pt-1 text-background/60">// {ir.optimization_notes}</div>
      ) : null}
    </div>
  )
}

function DataApiResult({ data }: { data: DataApiResponse }) {
  const p = data.pipeline
  return (
    <div className="space-y-1.5">
      <div className="text-background/60">// latest query</div>
      <div>&gt; system {p.system} (base: {p.base_system})</div>
      <div>&gt; candidates {p.candidate_count.toLocaleString()}</div>
      <div>&gt; filtered {p.filtered_count.toLocaleString()}</div>
      <div>&gt; returned {p.returned_count.toLocaleString()} chunks</div>
      {p.stan_active ? (
        <div className="text-background/80">
          &gt; STAN distillation on {p.stan_evidence_count ?? 0} evidence pieces
        </div>
      ) : null}
      {p.context_tokens_estimate != null ? (
        <div>&gt; context  ~{p.context_tokens_estimate.toLocaleString()} tokens → LLM</div>
      ) : null}
      <div>&gt; db latency {p.db_latency_ms.toFixed(1)} ms</div>
      <div>&gt; total  {p.total_ms.toFixed(1)} ms</div>
      <div className="pt-1 text-background">✓ assembled context, returned to AI App</div>
      {data.final_context ? (
        <details className="pt-2" open>
          <summary className="cursor-pointer text-background/60 hover:text-background">
            // final context — one coherent block, no chunks
          </summary>
          <div className="mt-1 max-h-80 overflow-y-auto whitespace-pre-wrap border border-background/15 p-2 text-background/80">
            {data.final_context}
          </div>
        </details>
      ) : null}
    </div>
  )
}
