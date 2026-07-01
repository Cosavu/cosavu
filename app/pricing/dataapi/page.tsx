"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const pricingRows = [
  { name: "Ingestion / Write", detail: "per GiB written", price: "Free" },
  { name: "Storage", detail: "per GiB per month", price: "$0.50" },
  { name: "Query Scan", detail: "per TiB queried", price: "$0.015" },
  { name: "Network Output", detail: "per GiB returned", price: "$0.12" },
]

const faqs = [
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
  {
    q: "What happens if I exceed my plan's usage limits?",
    a: "Usage above your included credits is billed automatically at the listed per-unit rates. You can set hard spend caps in your dashboard.",
  },
  {
    q: "Can I export my data if I decide to leave?",
    a: "Always. Full data export is available from the dashboard at any time, no questions asked.",
  },
]

const RATE = {
  storageGiB: 0.5,
  queryTiB: 0.015,
  egressGiB: 0.12,
}

function formatUSD(n: number) {
  if (n === 0) return "$0"
  if (n < 0.01) return `$${n.toFixed(4)}`
  return `$${n.toFixed(2)}`
}

function formatStorage(gib: number) {
  if (gib >= 1_048_576) return `${(gib / 1_048_576).toFixed(2)} PiB`
  if (gib >= 1024) return `${(gib / 1024).toFixed(1)} TiB`
  return `${gib} GiB`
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

export default function DataApiPricingPage() {
  const [storageGiB, setStorageGiB] = useState(80)
  const [queryTiB, setQueryTiB] = useState(2)
  const [egressGiB, setEgressGiB] = useState(50)

  const costs = useMemo(
    () => ({
      storage: storageGiB * RATE.storageGiB,
      query: queryTiB * RATE.queryTiB,
      egress: egressGiB * RATE.egressGiB,
    }),
    [storageGiB, queryTiB, egressGiB],
  )

  const total = costs.storage + costs.query + costs.egress

  const rows: SliderRow[] = [
    {
      label: "Storage",
      rateLabel: "$0.50 / GiB",
      value: storageGiB,
      setValue: setStorageGiB,
      min: 0,
      max: 1_048_576,
      step: 1024,
      usageLabel: formatStorage(storageGiB),
      cost: costs.storage,
    },
    {
      label: "Query Scan",
      rateLabel: "$0.015 / TiB",
      value: queryTiB,
      setValue: setQueryTiB,
      min: 0,
      max: 100,
      step: 1,
      usageLabel: `${queryTiB} TiB`,
      cost: costs.query,
    },
    {
      label: "Network Out",
      rateLabel: "$0.12 / GiB",
      value: egressGiB,
      setValue: setEgressGiB,
      min: 0,
      max: 500,
      step: 1,
      usageLabel: `${egressGiB} GiB`,
      cost: costs.egress,
    },
  ]

  return (
    <div className="w-full bg-background">

      {/* ── Hero ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 pt-24 lg:pt-32 pb-24">
        <div className="max-w-2xl space-y-10">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            <Link href="/pricing" className="hover:text-foreground transition-colors">← Pricing</Link>
            <span className="mx-2 opacity-30">/</span>DataAPI
          </p>
          <h1 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.1] tracking-tight text-foreground">
            Pay only for what<br />
            you <span className="bg-[#3EFFFC] text-black px-2 py-0.5">query</span>.
          </h1>
          <p className="font-mono text-sm leading-relaxed text-muted-foreground max-w-md">
            Storage + query-based pricing across three retrieval tiers. Free ingestion, predictable monthly bills, no infrastructure to manage.
          </p>
          <div className="flex gap-3">
            <Button size="sm" asChild><a href="https://console.cosavu.com">Get started for free</a></Button>
            <Button size="sm" variant="outline" asChild><Link href="/products/dataapi">Learn more</Link></Button>
          </div>
        </div>
      </section>

      {/* ── Rate card ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-24">
        <div className="mb-12 max-w-lg space-y-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Rates</p>
          <h2 className="font-mono text-3xl font-normal text-foreground leading-[1.15]">
            Four lines, <span className="bg-[#3EFFFC] text-black px-2 py-0.5">no surprises</span>.
          </h2>
          <p className="font-mono text-sm text-muted-foreground leading-loose">
            Ingestion is always free. You only pay for storage, queries, and bandwidth.
          </p>
        </div>

        <div className="border border-border">
          {pricingRows.map((row, i) => (
            <div
              key={row.name}
              className={`flex items-center justify-between gap-6 px-8 py-7 ${i !== pricingRows.length - 1 ? "border-b border-border" : ""}`}
            >
              <div>
                <p className="font-mono text-sm text-foreground">{row.name}</p>
                <p className="font-mono text-xs text-muted-foreground mt-1.5">{row.detail}</p>
              </div>
              <p className="font-mono text-2xl text-foreground tabular-nums">{row.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Not RAG ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-24">
        <div className="border border-border p-6 sm:p-8 lg:p-12 xl:p-16 grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1.6fr] items-start">
          <div className="space-y-5">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Not RAG</p>
            <h2 className="font-mono text-3xl font-normal text-foreground leading-[1.15]">
              Doesn&apos;t return chunks.<br />
              Returns <span className="bg-[#3EFFFC] text-black px-2 py-0.5">context</span>.
            </h2>
          </div>
          <div className="space-y-5 font-mono text-sm leading-loose text-muted-foreground">
            <p>
              Traditional RAG hands your model raw chunks of text and hopes it figures out the rest. DataAPI doesn&apos;t.
            </p>
            <p>
              We resolve, rank, deduplicate, and assemble the right context for your query — joined across your databases, vector indexes, and metadata. The LLM gets a single, coherent payload, not a bag of fragments.
            </p>
            <p className="text-foreground font-semibold">
              Fewer tokens. Higher accuracy. No glue code.
            </p>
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
            Start retrieving with <span className="bg-[#3EFFFC] text-black px-2 py-0.5">DataAPI</span> today.
          </h2>
          <p className="font-mono text-sm text-muted-foreground max-w-sm leading-loose">
            No credit card required. Free tier includes 5 GiB storage and 100 GiB queries per month.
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
