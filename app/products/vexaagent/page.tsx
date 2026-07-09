"use client"

import { useState, useEffect, Fragment } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

// ─── ASCII Agent Loop Animation ───────────────────────────────────────────────

const LOOP_FRAMES: string[][] = [
  [
    "> AGENT INVOKED",
    "",
    "  goal: \"draft a customer reply citing",
    "         the refund policy\"",
    "",
    "  PLAN ─────────────────────────────",
    "  ├─ retrieve refund policy",
    "  ├─ retrieve customer thread",
    "  └─ draft response",
    "",
    "  STEP 1/3  thinking ········· |",
  ],
  [
    "> CALLING DataAPI",
    "",
    "  query: \"refund policy\"",
    "  system: car-1.5",
    "",
    "  ↳ 247 candidates → 3 retained",
    "  ↳ context distilled (218 tokens)",
    "",
    "  TOOL OUTPUT  ✓",
    "",
    "  STEP 2/3  retrieving ······· /",
  ],
  [
    "> CALLING ContextAPI",
    "",
    "  prompt: drafting reply",
    "  budget: 800 tokens",
    "",
    "  ↳ STAN compression: 42%",
    "  ↳ PII scrubbed",
    "  ↳ governance pass ✓",
    "",
    "  PROMPT READY for Vexa-1",
    "  STEP 3/3  composing ········ -",
  ],
  [
    "> RESPONSE READY",
    "",
    "  \"Hi Sarah, thanks for reaching out.",
    "   Per our policy, refunds requested",
    "   within 30 days are processed in",
    "   3-5 business days...\"",
    "",
    "  TOKENS USED ── 218 + 354 = 572",
    "  TOOL CALLS ──  2",
    "  TOTAL ──────── 1.4s          ✓",
  ],
]

const TICKERS = ["|", "/", "—", "\\"]

function AgentLoopAnim() {
  const [frame, setFrame] = useState(0)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setTick((t) => {
        const next = t + 1
        if (next % 6 === 0) setFrame((f) => (f + 1) % LOOP_FRAMES.length)
        return next
      })
    }, 250)
    return () => clearInterval(id)
  }, [])

  const lines = LOOP_FRAMES[frame].map((l) => {
    const last = l[l.length - 1]
    if (last === "|" || last === "/" || last === "-" || last === "\\")
      return l.slice(0, -1) + TICKERS[tick % 4]
    return l
  })

  const isDone = frame === 3

  return (
    <div className="border border-border bg-background p-6 font-mono text-xs leading-relaxed">
      <div className="flex items-center gap-2 mb-5">
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground">agent loop</span>
        <span className={`ml-auto size-2 rounded-full ${isDone ? "bg-[#3EFFFC]" : "bg-emerald-400 animate-pulse"}`} />
      </div>
      {lines.map((l, i) => (
        <div key={i} className={`whitespace-pre h-[1.4em] ${
          l.trimStart().startsWith(">") ? "text-foreground font-semibold" :
          l.includes("✓") ? "text-[#3EFFFC]" :
          l.includes("├─") || l.includes("└─") || l.includes("↳") ? "text-foreground/70" :
          "text-muted-foreground"
        }`}>{l || " "}</div>
      ))}
    </div>
  )
}

// ─── Capabilities ──────────────────────────────────────────────────────────────

const capabilities = [
  { n: "01", title: "Multi-step reasoning", body: "Plans tasks into discrete steps, executes them in order, and replans on failure. No hand-rolled state machines required." },
  { n: "02", title: "Native tool use", body: "Calls ContextAPI, DataAPI, and your custom tools natively. Tool schemas auto-validated; failed calls are retried with adjusted inputs." },
  { n: "03", title: "Grounded by default", body: "Every response is backed by DataAPI retrieval. Hallucinations are blocked by source-citation enforcement at the agent level." },
  { n: "04", title: "Token-aware", body: "All prompts pass through ContextAPI before reaching Vexa-1. Long-running agents stay within budget without truncating context." },
  { n: "05", title: "Persistent memory", body: "Agent state, tool outputs, and intermediate reasoning persist across turns and sessions — keyed per user, per workflow." },
  { n: "06", title: "Streaming & async", body: "Token-by-token streaming for chat. Background mode for long-running workflows with webhook callbacks on completion." },
]

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function VexaAgentPage() {
  return (
    <div className="w-full bg-background">

      {/* ── Hero ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 pt-24 lg:pt-32 pb-24">
        <div className="max-w-2xl space-y-10">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            <Link href="/products" className="hover:text-foreground transition-colors">← Products</Link>
            <span className="mx-2 opacity-30">/</span>VexaAgent
          </p>
          <h1 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.1] tracking-tight text-foreground">
            Agents that <span className="bg-[#3EFFFC] text-black px-2 py-0.5">don&apos;t hallucinate</span>.<br />
            Powered by your data.
          </h1>
          <p className="font-mono text-sm leading-relaxed text-muted-foreground max-w-sm">
            VexaAgent is a production-grade agent runtime built on Vexa-1, ContextAPI, and DataAPI. Tool use, grounded reasoning, and token-aware planning — out of the box.
          </p>
          <div className="flex gap-3">
            <Button size="sm" asChild><a href="https://console.cosavu.com">Get early access</a></Button>
            <Button size="sm" variant="outline" asChild><a href="https://calendly.com/cosavu/30min" target="_blank" rel="noopener noreferrer">Talk to us</a></Button>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-3 divide-x divide-border border border-border max-w-lg">
          {[
            { v: "0%", l: "ungrounded answers" },
            { v: "1.4s", l: "median agent latency" },
            { v: "30+", l: "built-in tools" },
          ].map((s) => (
            <div key={s.l} className="px-6 py-5">
              <div className="font-mono text-xl font-normal text-foreground">{s.v}</div>
              <div className="font-mono text-[10px] uppercase tracking-wide text-muted-foreground mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Stack ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="grid grid-cols-1 gap-20 lg:grid-cols-2 items-center">
          <div className="space-y-6">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">The full stack, orchestrated</p>
            <h2 className="font-mono text-3xl font-normal leading-tight text-foreground">
              Three APIs.<br />
              <span className="bg-[#3EFFFC] text-black px-2 py-0.5">One agent loop</span>.
            </h2>
            <p className="font-mono text-sm leading-relaxed text-muted-foreground">
              VexaAgent orchestrates ContextAPI for prompt optimisation, DataAPI for grounded retrieval, and Vexa-1 for reasoning — every loop, every turn.
            </p>
            <p className="font-mono text-sm leading-relaxed text-muted-foreground">
              You write the goal. The agent plans, retrieves, composes, and verifies — without you wiring up the orchestration.
            </p>
          </div>
          <AgentLoopAnim />
        </div>
      </section>

      {/* ── Architecture ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="mb-16 max-w-lg space-y-3">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">How it works</p>
          <h2 className="font-mono text-3xl font-normal text-foreground">
            One loop.<br /><span className="bg-[#3EFFFC] text-black px-2 py-0.5">Four primitives.</span>
          </h2>
        </div>
        <div className="font-mono text-xs">
          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:flex-wrap">
            {[
              { label: "PLAN", desc: "decompose goal" },
              { label: "RETRIEVE", desc: "DataAPI grounding" },
              { label: "COMPOSE", desc: "ContextAPI + Vexa-1" },
              { label: "VERIFY", desc: "self-check & cite" },
            ].map((step, i, arr) => (
              <Fragment key={step.label}>
                <div className="flex-1 border border-border p-5 hover:bg-foreground/3 transition-colors duration-150">
                  <p className="font-mono text-[10px] text-muted-foreground/50 mb-2">0{i + 1}</p>
                  <p className="font-mono text-sm font-semibold text-foreground">{step.label}</p>
                  <p className="font-mono text-[11px] text-muted-foreground mt-1">{step.desc}</p>
                </div>
                {i < arr.length - 1 && <span className="font-mono text-foreground hidden sm:block">→</span>}
              </Fragment>
            ))}
          </div>
          <p className="font-mono text-[11px] text-muted-foreground mt-6">
            ↻ Loop continues until goal is satisfied or budget is exhausted. State persists between iterations.
          </p>
        </div>
      </section>

      {/* ── Capabilities ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="mb-16 space-y-3">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Capabilities</p>
          <h2 className="font-mono text-3xl font-normal text-foreground">What VexaAgent does</h2>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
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

      {/* ── Use cases ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="grid grid-cols-1 gap-20 lg:grid-cols-2 items-start">
          <div className="space-y-6">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Use cases</p>
            <h2 className="font-mono text-3xl font-normal leading-tight text-foreground">
              Built for the agents<br />you actually <span className="bg-[#3EFFFC] text-black px-2 py-0.5">ship</span>.
            </h2>
            <p className="font-mono text-sm leading-relaxed text-muted-foreground">
              Customer ops, internal copilots, research assistants, ticket triage, code review — workflows where hallucinations cost real money.
            </p>
          </div>
          <div className="space-y-3">
            {[
              { tag: "support", title: "Customer support copilot", body: "Drafts responses grounded in policy docs and prior tickets — never invents a refund window." },
              { tag: "ops", title: "Ticket triage & routing", body: "Reads incoming tickets, retrieves runbooks, classifies severity, routes to the right team." },
              { tag: "research", title: "Internal research assistant", body: "Synthesises across your knowledge base with full citations. No more 'I think it's in Notion somewhere.'" },
              { tag: "code", title: "Code review & PR summaries", body: "Pulls relevant code context, reviews against your style guide, posts grounded review comments." },
            ].map((u) => (
              <div key={u.title} className="border border-border p-5 hover:bg-foreground/3 transition-colors duration-150">
                <div className="flex items-start gap-4">
                  <span className="font-mono text-[9px] uppercase tracking-widest px-1.5 py-0.5 border border-border text-muted-foreground shrink-0 mt-0.5">{u.tag}</span>
                  <div>
                    <p className="font-mono text-sm font-semibold text-foreground">{u.title}</p>
                    <p className="font-mono text-[11px] text-muted-foreground mt-1.5 leading-relaxed">{u.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="border border-border p-16 flex flex-col items-center gap-6 text-center">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Early access</p>
          <h2 className="font-mono text-3xl font-normal text-foreground">
            VexaAgent is in <span className="bg-[#3EFFFC] text-black px-2 py-0.5">private beta</span>.
          </h2>
          <p className="font-mono text-sm text-muted-foreground max-w-sm">
            Join the early access list. We&apos;re onboarding teams shipping agents to production.
          </p>
          <div className="flex flex-wrap gap-3 mt-2">
            <Button size="sm" asChild><Link href="/contact">Request access</Link></Button>
            <Button size="sm" variant="outline" asChild><Link href="/products">Compare products</Link></Button>
          </div>
        </div>
      </section>

    </div>
  )
}
