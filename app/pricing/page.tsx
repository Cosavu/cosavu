import Link from "next/link"
import { Button } from "@/components/ui/button"

const options = [
  {
    slug: "contextapi",
    name: "ContextAPI",
    tagline: "Pay per token saved.",
    starting: "$0.75",
    unit: "per 1M tokens saved",
    description: "Drop-in token compression in front of any LLM. You only pay for the tokens we actually save you — net savings, every call.",
    bullets: ["No upfront cost", "Provider-agnostic", "STAN-1-Mini RL engine"],
    href: "/pricing/contextapi",
  },
  {
    slug: "dataapi",
    name: "DataAPI",
    tagline: "Pay only for what you query.",
    starting: "$0.015",
    unit: "per TiB scanned",
    description: "Storage + query-based pricing for your knowledge base. Three retrieval tiers, one endpoint, predictable monthly bills.",
    bullets: ["Free ingestion", "Three retrieval tiers", "Multi-tenant isolated"],
    href: "/pricing/dataapi",
  },
  {
    slug: "vexaagent",
    name: "VexaAgent",
    tagline: "Custom pricing.",
    starting: "Beta",
    unit: "early access program",
    description: "Production agent runtime built on ContextAPI + DataAPI + Vexa-1. Currently in private beta with white-glove onboarding.",
    bullets: ["Custom contracts", "White-glove onboarding", "Dedicated infrastructure"],
    href: "/products/vexaagent",
  },
]

export default function PricingChooserPage() {
  return (
    <div className="w-full bg-background">

      {/* ── Hero ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 pt-24 lg:pt-32 pb-24">
        <div className="max-w-2xl space-y-10">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Pricing</p>
          <h1 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.1] tracking-tight text-foreground">
            Pay for what you use.<br />
            Nothing <span className="bg-[#3EFFFC] text-black px-2 py-0.5">you don&apos;t</span>.
          </h1>
          <p className="font-mono text-sm leading-relaxed text-muted-foreground max-w-md">
            Cosavu ships three products with three pricing models. Pick the one that matches what you&apos;re building — combine them later without changing your contract.
          </p>
        </div>
      </section>

      {/* ── Product cards ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 pb-20 lg:pb-32">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {options.map((opt) => (
            <Link
              key={opt.slug}
              href={opt.href}
              className="group flex flex-col border border-border bg-background p-10 hover:bg-foreground/3 transition-colors duration-150"
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{opt.name}</p>

              <h2 className="mt-6 font-mono text-2xl font-normal leading-snug text-foreground">
                {opt.tagline}
              </h2>

              <div className="mt-8 space-y-1">
                <p className="font-mono text-3xl text-foreground tabular-nums">{opt.starting}</p>
                <p className="font-mono text-[11px] uppercase tracking-wide text-muted-foreground">{opt.unit}</p>
              </div>

              <p className="mt-8 font-mono text-xs leading-relaxed text-muted-foreground">
                {opt.description}
              </p>

              <ul className="mt-8 space-y-2.5">
                {opt.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 font-mono text-xs text-muted-foreground">
                    <span className="text-foreground shrink-0 mt-0.5">›</span>
                    {b}
                  </li>
                ))}
              </ul>

              <p className="mt-10 font-mono text-xs text-foreground group-hover:underline underline-offset-4">
                See {opt.name} pricing →
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Enterprise CTA ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 pb-40">
        <div className="border border-border p-8 sm:p-12 lg:p-16 xl:p-20 grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr] items-center">
          <div className="space-y-6">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Enterprise</p>
            <h2 className="font-mono text-3xl font-normal text-foreground leading-[1.15]">
              Need a <span className="bg-[#3EFFFC] text-black px-2 py-0.5">custom contract</span>?
            </h2>
            <p className="font-mono text-sm text-muted-foreground leading-loose max-w-md">
              Annual contracts, capacity-based pricing, self-hosted deployment, and dedicated support. Built for procurement and finance teams who don&apos;t love per-token bills.
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:items-end">
            <Button size="sm" asChild><Link href="/enterprise">See enterprise plans</Link></Button>
            <Button size="sm" variant="outline" asChild><a href="https://calendly.com/cosavu/30min" target="_blank" rel="noopener noreferrer">Talk to sales</a></Button>
          </div>
        </div>
      </section>

    </div>
  )
}
