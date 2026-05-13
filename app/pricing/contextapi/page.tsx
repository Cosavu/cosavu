"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const pricingRows = [
  { name: "Per 1M tokens saved", price: "$0.75" },
  { name: "Per 1,000 Context Units", price: "$0.60" },
  { name: "Per 1 Context Unit", price: "$0.0006" },
]

const modelGroups = [
  {
    lab: "Anthropic",
    models: [
      { name: "Claude Opus 4.7", price: 15.0 },
      { name: "Claude Sonnet 4.6", price: 3.0 },
      { name: "Claude Haiku 4.5", price: 0.8 },
    ],
  },
  {
    lab: "OpenAI",
    models: [
      { name: "GPT-5 Pro", price: 10.0 },
      { name: "GPT-5", price: 5.0 },
      { name: "o3-pro", price: 15.0 },
      { name: "o4", price: 7.5 },
    ],
  },
  {
    lab: "Google",
    models: [
      { name: "Gemini 2.5 Ultra", price: 6.0 },
      { name: "Gemini 2.5 Pro", price: 2.5 },
    ],
  },
  {
    lab: "xAI",
    models: [
      { name: "Grok 4 Heavy", price: 6.0 },
      { name: "Grok 4", price: 3.0 },
    ],
  },
  {
    lab: "Meta",
    models: [{ name: "Llama 4 405B", price: 1.8 }],
  },
  {
    lab: "DeepSeek",
    models: [
      { name: "DeepSeek R2 Pro", price: 4.0 },
      { name: "DeepSeek R2", price: 0.5 },
    ],
  },
  {
    lab: "Mistral",
    models: [
      { name: "Mistral Ultra", price: 5.0 },
      { name: "Mistral Large 3", price: 2.5 },
    ],
  },
]

const models = modelGroups.flatMap((g) => g.models.map((m) => ({ ...m, lab: g.lab })))

const faqs = [
  {
    q: "What is a Context Unit?",
    a: "A Context Unit (CU) is one refinement operation on a token window — compression, deduplication, or restructuring. Most prompts cost between 1 and 5 CUs depending on length and complexity.",
  },
  {
    q: "Does ContextAPI work with any LLM provider?",
    a: "Yes. ContextAPI sits in front of any provider — OpenAI, Anthropic, Google, open-source models, your own deployment. Same endpoint, smaller bill.",
  },
  {
    q: "Do unused credits rollover to the next month?",
    a: "No — credits reset at the start of each billing cycle. Any unused free or promo credits expire at the end of the month.",
  },
  {
    q: "What payment methods do you accept?",
    a: "All major credit cards (Visa, Mastercard, Amex) via Stripe. Enterprise plans also support ACH and wire transfer with annual contracts.",
  },
  {
    q: "Can I change my plan in the middle of a billing cycle?",
    a: "Yes. Upgrades take effect immediately and are prorated. Downgrades take effect at the end of the current billing period.",
  },
]

const RATE = {
  tokens: 0.75 / 1_000_000,
  contextUnits: 0.6 / 1_000,
}

function formatUSD(n: number) {
  if (n === 0) return "$0"
  if (n < 0.01) return `$${n.toFixed(4)}`
  return `$${n.toFixed(2)}`
}

function formatCompact(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`
  return `${n}`
}

type SliderRow = {
  label: string
  rateLabel: string
  value: number
  setValue: (n: number) => void
  min: number
  max: number
  step: number
  usageLabel: string
  cost: number
}

function CalcRow({ row }: { row: SliderRow }) {
  return (
    <div className="grid grid-cols-12 items-center gap-6 border-b border-border py-6 text-xs last:border-b-0">
      <div className="col-span-2 font-mono text-foreground">{row.label}</div>
      <div className="col-span-2 font-mono text-muted-foreground">{row.rateLabel}</div>
      <div className="col-span-5">
        <input
          type="range"
          min={row.min}
          max={row.max}
          step={row.step}
          value={row.value}
          onChange={(e) => row.setValue(Number(e.target.value))}
          className="cosavu-slider"
        />
      </div>
      <div className="col-span-2 font-mono text-muted-foreground">{row.usageLabel}</div>
      <div className="col-span-1 text-right font-mono text-foreground tabular-nums">{formatUSD(row.cost)}</div>
    </div>
  )
}

export default function ContextApiPricingPage() {
  const [tokens, setTokens] = useState(10_000_000)
  const [contextUnits, setContextUnits] = useState(50_000)
  const [selectedModel, setSelectedModel] = useState(models[0])

  const tokensSaved = tokens
  const tokensIn = tokensSaved / 0.4
  const tokensOut = tokensIn - tokensSaved
  const exWithout = (tokensIn / 1_000_000) * selectedModel.price
  const exLlmSavings = (tokensSaved / 1_000_000) * selectedModel.price
  const exCompressionCost = (tokensSaved / 1_000_000) * 0.75
  const exYouSave = exLlmSavings - exCompressionCost

  const costs = useMemo(
    () => ({
      tokens: tokens * RATE.tokens,
      contextUnits: contextUnits * RATE.contextUnits,
    }),
    [tokens, contextUnits],
  )

  const total = costs.tokens + costs.contextUnits

  const rows: SliderRow[] = [
    {
      label: "Tokens saved",
      rateLabel: "$0.75 / 1M",
      value: tokens,
      setValue: setTokens,
      min: 0,
      max: 200_000_000,
      step: 100_000,
      usageLabel: `${formatCompact(tokens)} saved`,
      cost: costs.tokens,
    },
    {
      label: "Context Units",
      rateLabel: "$0.60 / 1K",
      value: contextUnits,
      setValue: setContextUnits,
      min: 0,
      max: 1_000_000,
      step: 500,
      usageLabel: `${formatCompact(contextUnits)} CU`,
      cost: costs.contextUnits,
    },
  ]

  return (
    <div className="w-full bg-background">

      {/* ── Hero ── */}
      <section className="mx-auto w-full max-w-7xl px-12 pt-32 pb-24">
        <div className="max-w-2xl space-y-10">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            <Link href="/pricing" className="hover:text-foreground transition-colors">← Pricing</Link>
            <span className="mx-2 opacity-30">/</span>ContextAPI
          </p>
          <h1 className="font-mono text-5xl font-normal leading-[1.1] tracking-tight text-foreground">
            Pay per token saved.<br />
            Save on <span className="bg-blue-600 text-white px-2 py-1">every prompt</span>.
          </h1>
          <p className="font-mono text-sm leading-relaxed text-muted-foreground max-w-md">
            ContextAPI charges only for the tokens it actually saves you. Drop in front of any LLM — your bill is always net positive.
          </p>
          <div className="flex gap-3">
            <Button size="sm" asChild><a href="https://console.cosavu.com">Get started for free</a></Button>
            <Button size="sm" variant="outline" asChild><Link href="/products/contextapi">Learn more</Link></Button>
          </div>
        </div>
      </section>

      {/* ── Rate card ── */}
      <section className="mx-auto w-full max-w-7xl px-12 py-24">
        <div className="mb-12 max-w-lg space-y-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Rates</p>
          <h2 className="font-mono text-3xl font-normal text-foreground leading-[1.15]">
            Simple, <span className="bg-blue-600 text-white px-2 py-1">usage-based</span>.
          </h2>
          <p className="font-mono text-sm text-muted-foreground leading-loose">
            No tiers, no minimums, no commitments. Pay only for what you use.
          </p>
        </div>

        <div className="border border-border">
          {pricingRows.map((row, i) => (
            <div
              key={row.name}
              className={`flex items-center justify-between px-8 py-7 ${i !== pricingRows.length - 1 ? "border-b border-border" : ""}`}
            >
              <p className="font-mono text-sm text-foreground">{row.name}</p>
              <p className="font-mono text-2xl text-foreground tabular-nums">{row.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Calculator ── */}
      <section className="mx-auto w-full max-w-7xl px-12 py-24">
        <div className="mb-12 max-w-lg space-y-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Calculator</p>
          <h2 className="font-mono text-3xl font-normal text-foreground leading-[1.15]">
            Estimate your <span className="bg-blue-600 text-white px-2 py-1">monthly bill</span>.
          </h2>
          <p className="font-mono text-sm text-muted-foreground leading-loose">
            Drag the sliders to model your usage. Numbers update in real time.
          </p>
        </div>

        <div className="border border-border">
          <div className="border-b border-border px-8 py-4">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Drag to experiment</p>
          </div>
          <div className="px-8 py-4">
            <div className="grid grid-cols-12 gap-6 border-b border-border py-4 text-[10px] uppercase tracking-widest text-muted-foreground">
              <div className="col-span-2">Metric</div>
              <div className="col-span-2">Rate</div>
              <div className="col-span-5">Adjust</div>
              <div className="col-span-2">Usage</div>
              <div className="col-span-1 text-right">Cost</div>
            </div>
            {rows.map((row) => (
              <CalcRow key={row.label} row={row} />
            ))}
            <div className="grid grid-cols-12 items-center gap-6 border-t-2 border-border py-6 text-sm">
              <div className="col-span-11 font-mono font-semibold text-foreground">Estimated monthly total</div>
              <div className="col-span-1 text-right font-mono text-xl font-semibold text-foreground tabular-nums">{formatUSD(total)}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Savings example ── */}
      <section className="mx-auto w-full max-w-7xl px-12 py-24">
        <div className="mb-12 max-w-lg space-y-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Savings example</p>
          <h2 className="font-mono text-3xl font-normal text-foreground leading-[1.15]">
            See <span className="bg-blue-600 text-white px-2 py-1">net savings</span> per model.
          </h2>
          <p className="font-mono text-sm text-muted-foreground leading-loose">
            Pick a frontier model and watch the maths. Numbers update from the sliders above.
          </p>
        </div>

        <div className="border border-border p-10 lg:p-12 space-y-10">

          {/* Model picker */}
          <div className="flex flex-wrap items-center gap-4">
            <label htmlFor="model-select" className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Model
            </label>
            <select
              id="model-select"
              value={selectedModel.name}
              onChange={(e) => {
                const next = models.find((m) => m.name === e.target.value)
                if (next) setSelectedModel(next)
              }}
              className="border border-border bg-background px-4 py-2.5 font-mono text-xs text-foreground outline-none focus:border-foreground transition-colors duration-150"
            >
              {modelGroups.map((group) => (
                <optgroup key={group.lab} label={group.lab}>
                  {group.models.map((m) => (
                    <option key={m.name} value={m.name}>
                      {m.name} — ${m.price.toFixed(2)}/M
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <span className="font-mono text-xs text-muted-foreground">
              {formatCompact(tokensIn)} in · {formatCompact(tokensSaved)} compressed · {formatCompact(tokensOut)} out
            </span>
          </div>

          {/* Maths */}
          <div className="space-y-1 font-mono text-sm">
            <div className="flex items-baseline justify-between gap-4 border-b border-border py-5">
              <span className="text-foreground">Without compression</span>
              <span className="flex items-baseline gap-8">
                <span className="text-xs text-muted-foreground">
                  ({formatCompact(tokensIn)} × ${selectedModel.price.toFixed(2)})
                </span>
                <span className="w-24 text-right text-foreground tabular-nums">{formatUSD(exWithout)}</span>
              </span>
            </div>

            <div className="flex items-baseline justify-between gap-4 border-b border-border py-5">
              <span className="text-foreground">LLM savings</span>
              <span className="flex items-baseline gap-8">
                <span className="text-xs text-muted-foreground">
                  ({formatCompact(tokensSaved)} × ${selectedModel.price.toFixed(2)})
                </span>
                <span className="w-24 text-right text-blue-600 tabular-nums">+{formatUSD(exLlmSavings)}</span>
              </span>
            </div>

            <div className="flex items-baseline justify-between gap-4 border-b border-border py-5">
              <span className="text-foreground">Compression cost</span>
              <span className="flex items-baseline gap-8">
                <span className="text-xs text-muted-foreground">
                  ({formatCompact(tokensSaved)} × $0.75/M)
                </span>
                <span className="w-24 text-right text-red-400/70 tabular-nums">−{formatUSD(exCompressionCost)}</span>
              </span>
            </div>

            <div className="flex items-baseline justify-between gap-4 pt-6">
              <span className="font-semibold text-foreground">You save</span>
              <span className="w-24 text-right text-2xl font-semibold text-foreground tabular-nums">{formatUSD(exYouSave)}</span>
            </div>
          </div>

          <p className="font-mono text-xs text-muted-foreground leading-loose">
            We charge <span className="text-foreground">$0.75 per 1M tokens saved</span>. Your bill is always less than what you would have paid the LLM directly. Drag the &quot;Tokens saved&quot; slider above to recalculate.
          </p>
        </div>
      </section>

      {/* ── FAQs ── */}
      <section className="mx-auto w-full max-w-7xl px-12 py-24">
        <div className="mb-12 max-w-lg space-y-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">FAQ</p>
          <h2 className="font-mono text-3xl font-normal text-foreground leading-[1.15]">
            Pricing <span className="bg-blue-600 text-white px-2 py-1">questions</span>.
          </h2>
        </div>

        <div className="border-y border-border divide-y divide-border">
          {faqs.map((faq) => (
            <details key={faq.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7 px-2 font-mono text-sm text-foreground hover:bg-foreground/3 transition-colors duration-150">
                <span>{faq.q}</span>
                <span className="text-muted-foreground transition-transform duration-200 group-open:rotate-45 text-lg">+</span>
              </summary>
              <p className="pb-7 px-2 font-mono text-sm leading-loose text-muted-foreground max-w-3xl">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="mx-auto w-full max-w-7xl px-12 py-32">
        <div className="border border-border p-16 lg:p-20 flex flex-col items-center gap-8 text-center">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Get started</p>
          <h2 className="font-mono text-3xl font-normal text-foreground leading-[1.15]">
            Start saving with <span className="bg-blue-600 text-white px-2 py-1">ContextAPI</span> today.
          </h2>
          <p className="font-mono text-sm text-muted-foreground max-w-sm leading-loose">
            No credit card required. Free tier covers your first 1M tokens saved per month.
          </p>
          <div className="flex gap-3 mt-2">
            <Button size="sm" asChild><a href="https://console.cosavu.com">Get API key</a></Button>
            <Button size="sm" variant="outline" asChild><a href="https://calendly.com/cosavu/30min" target="_blank" rel="noopener noreferrer">Talk to sales</a></Button>
          </div>
        </div>
      </section>

    </div>
  )
}
