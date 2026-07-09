"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const tiers = [
  { name: "Frontier", range: "Model input > $10 / M", rate: "$2.50", value: 2.5 },
  { name: "Premium", range: "Model input $2 – $10 / M", rate: "$0.50", value: 0.5 },
  { name: "Standard", range: "Model input $0.50 – $2 / M", rate: "$0.15", value: 0.15 },
  { name: "Lite", range: "Model input ≤ $0.50 / M", rate: "$0.05", value: 0.05 },
]

function getCompressionRate(inputPricePerM: number): number {
  if (inputPricePerM > 10) return 2.5
  if (inputPricePerM > 2) return 0.5
  if (inputPricePerM > 0.5) return 0.15
  return 0.05
}

function getTierName(inputPricePerM: number): string {
  if (inputPricePerM > 10) return "Frontier"
  if (inputPricePerM > 2) return "Premium"
  if (inputPricePerM > 0.5) return "Standard"
  return "Lite"
}

const modelGroups = [
  {
    lab: "OpenAI",
    models: [
      { name: "GPT-5.5 Pro", input: 30.0, output: 180.0 },
      { name: "GPT-5.5", input: 5.0, output: 30.0 },
      { name: "GPT-5.4", input: 2.5, output: 15.0 },
      { name: "GPT-5.4 Mini", input: 0.75, output: 4.5 },
      { name: "GPT-5.4 Nano", input: 0.2, output: 1.25 },
    ],
  },
  {
    lab: "Anthropic",
    models: [
      { name: "Opus 4.7 Fast", input: 30.0, output: 150.0 },
      { name: "Claude Opus 4.7", input: 5.0, output: 25.0 },
      { name: "Claude Sonnet 4.6", input: 3.0, output: 15.0 },
      { name: "Claude Haiku 4.5", input: 1.0, output: 5.0 },
    ],
  },
  {
    lab: "Google",
    models: [
      { name: "Gemini 3.1 Pro", input: 2.0, output: 12.0 },
      { name: "Gemini 3 Flash", input: 0.5, output: 3.0 },
      { name: "Gemini 3.1 Flash-Lite", input: 0.25, output: 1.5 },
    ],
  },
  {
    lab: "xAI",
    models: [
      { name: "Grok 4.20", input: 2.0, output: 6.0 },
      { name: "Grok 4.3", input: 1.25, output: 2.5 },
      { name: "Grok 4.1 Fast", input: 0.2, output: 0.5 },
    ],
  },
  {
    lab: "TNSA AI",
    models: [
      { name: "NGen-4", input: 0.57, output: 1.04 },
      { name: "NGen-4 Mini", input: 0.38, output: 0.66 },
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

const CU_RATE = 0.6 / 1_000  // $0.60 per 1,000 Context Units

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
    <div className="border-b border-border py-5 text-xs last:border-b-0 lg:py-6">
      {/* Mobile: stacked */}
      <div className="flex flex-col gap-3 lg:hidden">
        <div className="flex items-baseline justify-between gap-3">
          <span className="font-mono font-semibold text-foreground">{row.label}</span>
          <span className="font-mono text-foreground tabular-nums">{formatUSD(row.cost)}</span>
        </div>
        <div className="flex items-center justify-between gap-3 text-[11px]">
          <span className="font-mono text-muted-foreground">{row.rateLabel}</span>
          <span className="font-mono text-muted-foreground">{row.usageLabel}</span>
        </div>
        <input
          type="range"
          min={row.min}
          max={row.max}
          step={row.step}
          value={row.value}
          onChange={(e) => row.setValue(Number(e.target.value))}
          className="cosavu-slider w-full"
        />
      </div>

      {/* Desktop: 12-col grid */}
      <div className="hidden lg:grid lg:grid-cols-12 lg:items-center lg:gap-6">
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
            className="cosavu-slider w-full"
          />
        </div>
        <div className="col-span-2 font-mono text-muted-foreground">{row.usageLabel}</div>
        <div className="col-span-1 text-right font-mono text-foreground tabular-nums">{formatUSD(row.cost)}</div>
      </div>
    </div>
  )
}

export default function ContextApiPricingPage() {
  const [tokens, setTokens] = useState(10_000_000)
  const [contextUnits, setContextUnits] = useState(50_000)
  const [selectedModel, setSelectedModel] = useState(models[0])

  const currentRate = getCompressionRate(selectedModel.input)
  const currentTier = getTierName(selectedModel.input)

  const tokensSaved = tokens
  const tokensIn = tokensSaved / 0.4
  const tokensOut = tokensIn - tokensSaved
  const exWithout = (tokensIn / 1_000_000) * selectedModel.input
  const exLlmSavings = (tokensSaved / 1_000_000) * selectedModel.input
  const exCompressionCost = (tokensSaved / 1_000_000) * currentRate
  const exYouSave = exLlmSavings - exCompressionCost

  const costs = useMemo(
    () => ({
      tokens: (tokens / 1_000_000) * currentRate,
      contextUnits: contextUnits * CU_RATE,
    }),
    [tokens, contextUnits, currentRate],
  )

  const total = costs.tokens + costs.contextUnits

  const rows: SliderRow[] = [
    {
      label: "Tokens saved",
      rateLabel: `$${currentRate.toFixed(2)} / 1M`,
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
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 pt-24 lg:pt-32 pb-24">
        <div className="max-w-2xl space-y-10">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            <Link href="/pricing" className="hover:text-foreground transition-colors">← Pricing</Link>
            <span className="mx-2 opacity-30">/</span>ContextAPI
          </p>
          <h1 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.1] tracking-tight text-foreground">
            Pay per token saved.<br />
            Save on <span className="bg-[#3EFFFC] text-black px-2 py-0.5">every prompt</span>.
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
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-24">
        <div className="mb-12 max-w-lg space-y-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Rates</p>
          <h2 className="font-mono text-3xl font-normal text-foreground leading-[1.15]">
            Adaptive, <span className="bg-[#3EFFFC] text-black px-2 py-0.5">always net-positive</span>.
          </h2>
          <p className="font-mono text-sm text-muted-foreground leading-loose">
            Our rate scales with your model. Frontier models save you more — so we charge more.
            On a Lite model, our cut is pennies. You always pay less than what you would have paid the LLM directly.
          </p>
        </div>

        {/* Adaptive tiers */}
        <div className="space-y-2 mb-3">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
            Tokens saved · adaptive by model tier
          </p>
        </div>
        <div className="border border-border">
          {tiers.map((t, i) => (
            <div
              key={t.name}
              className={`flex items-center justify-between gap-6 px-8 py-7 ${i !== tiers.length - 1 ? "border-b border-border" : ""}`}
            >
              <div>
                <p className="font-mono text-sm font-semibold text-foreground">{t.name}</p>
                <p className="font-mono text-xs text-muted-foreground mt-1.5">{t.range}</p>
              </div>
              <p className="font-mono text-2xl text-foreground tabular-nums whitespace-nowrap">
                {t.rate}
                <span className="font-mono text-sm text-muted-foreground ml-2">/ 1M saved</span>
              </p>
            </div>
          ))}
        </div>

        {/* Flat Context Unit rate */}
        <div className="space-y-2 mt-12 mb-3">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
            Context Units · flat
          </p>
        </div>
        <div className="border border-border">
          <div className="flex items-center justify-between px-8 py-7 border-b border-border">
            <p className="font-mono text-sm text-foreground">Per 1,000 Context Units</p>
            <p className="font-mono text-2xl text-foreground tabular-nums">$0.60</p>
          </div>
          <div className="flex items-center justify-between px-8 py-7">
            <p className="font-mono text-sm text-foreground">Per 1 Context Unit</p>
            <p className="font-mono text-2xl text-foreground tabular-nums">$0.0006</p>
          </div>
        </div>
      </section>

      {/* ── Calculator ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-24">
        <div className="mb-12 max-w-lg space-y-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Calculator</p>
          <h2 className="font-mono text-3xl font-normal text-foreground leading-[1.15]">
            Estimate your <span className="bg-[#3EFFFC] text-black px-2 py-0.5">monthly bill</span>.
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
            <div className="hidden lg:grid lg:grid-cols-12 lg:gap-6 border-b border-border py-4 text-[10px] uppercase tracking-widest text-muted-foreground">
              <div className="col-span-2">Metric</div>
              <div className="col-span-2">Rate</div>
              <div className="col-span-5">Adjust</div>
              <div className="col-span-2">Usage</div>
              <div className="col-span-1 text-right">Cost</div>
            </div>
            {rows.map((row) => (
              <CalcRow key={row.label} row={row} />
            ))}
            <div className="flex items-baseline justify-between gap-4 border-t-2 border-border py-6 text-sm">
              <span className="font-mono font-semibold text-foreground">Estimated monthly total</span>
              <span className="font-mono text-xl font-semibold text-foreground tabular-nums">{formatUSD(total)}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Savings example ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-24">
        <div className="mb-12 max-w-lg space-y-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Savings example</p>
          <h2 className="font-mono text-3xl font-normal text-foreground leading-[1.15]">
            See <span className="bg-[#3EFFFC] text-black px-2 py-0.5">net savings</span> per model.
          </h2>
          <p className="font-mono text-sm text-muted-foreground leading-loose">
            Pick a frontier model and watch the maths. Numbers update from the sliders above.
          </p>
        </div>

        <div className="border border-border p-6 sm:p-8 lg:p-10 xl:p-12 space-y-10">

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
                      {m.name} — ${m.input.toFixed(2)} in / ${m.output.toFixed(2)} out per M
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
                  ({formatCompact(tokensIn)} × ${selectedModel.input.toFixed(2)})
                </span>
                <span className="w-24 text-right text-foreground tabular-nums">{formatUSD(exWithout)}</span>
              </span>
            </div>

            <div className="flex items-baseline justify-between gap-4 border-b border-border py-5">
              <span className="text-foreground">LLM savings</span>
              <span className="flex items-baseline gap-8">
                <span className="text-xs text-muted-foreground">
                  ({formatCompact(tokensSaved)} × ${selectedModel.input.toFixed(2)})
                </span>
                <span className="w-24 text-right text-[#3EFFFC] tabular-nums">+{formatUSD(exLlmSavings)}</span>
              </span>
            </div>

            <div className="flex items-baseline justify-between gap-4 border-b border-border py-5">
              <span className="text-foreground">
                Compression cost
                <span className="ml-2 font-mono text-[9px] uppercase tracking-widest px-1.5 py-0.5 border border-[#3EFFFC]/40 text-[#3EFFFC]">
                  {currentTier} tier
                </span>
              </span>
              <span className="flex items-baseline gap-8">
                <span className="text-xs text-muted-foreground">
                  ({formatCompact(tokensSaved)} × ${currentRate.toFixed(2)}/M)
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
            For <span className="text-foreground">{selectedModel.name}</span> ({currentTier} tier), we charge{" "}
            <span className="text-foreground">${currentRate.toFixed(2)} per 1M tokens saved</span>.
            Our rate adapts to your model — you always pay less than what you would have paid the LLM directly.
            Drag the &quot;Tokens saved&quot; slider above to recalculate.
          </p>
        </div>
      </section>

      {/* ── FAQs ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-24">
        <div className="mb-12 max-w-lg space-y-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">FAQ</p>
          <h2 className="font-mono text-3xl font-normal text-foreground leading-[1.15]">
            Pricing <span className="bg-[#3EFFFC] text-black px-2 py-0.5">questions</span>.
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
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="border border-border p-8 sm:p-12 lg:p-16 xl:p-20 flex flex-col items-center gap-8 text-center">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Get started</p>
          <h2 className="font-mono text-3xl font-normal text-foreground leading-[1.15]">
            Start saving with <span className="bg-[#3EFFFC] text-black px-2 py-0.5">ContextAPI</span> today.
          </h2>
          <p className="font-mono text-sm text-muted-foreground max-w-sm leading-loose">
            No credit card required. Free tier covers your first 1M tokens saved per month.
          </p>
          <div className="flex flex-wrap gap-3 mt-2">
            <Button size="sm" asChild><a href="https://console.cosavu.com">Get API key</a></Button>
            <Button size="sm" variant="outline" asChild><a href="https://calendly.com/cosavu/30min" target="_blank" rel="noopener noreferrer">Talk to sales</a></Button>
          </div>
        </div>
      </section>

    </div>
  )
}
