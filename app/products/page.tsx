import Link from "next/link"
import { Button } from "@/components/ui/button"

const products = [
  {
    slug: "contextapi",
    name: "ContextAPI",
    tagline: "Every token is a cost. Cut the ones that don't matter.",
    description:
      "ContextAPI is the optimisation surface of the Cosavu infrastructure. It parses every prompt into typed blocks, runs them through the STAN-1-Mini RL meta-controller, and emits an optimised package — fewer tokens, same intent.",
    bullets: [
      "STAN-1-Mini RL optimisation engine",
      "5-stage prompt compilation pipeline",
      "cosavu-small / medium / large model tiers",
      "Code audit + production readiness scoring",
      "PII scrubbing & token budget enforcement",
    ],
    stat: { value: "45–50%", label: "average token reduction" },
    href: "/products/contextapi",
    pricingHref: "/pricing/contextapi",
  },
  {
    slug: "dataapi",
    name: "DataAPI",
    tagline: "Your model gets context, not fragments.",
    description:
      "DataAPI indexes your knowledge base and returns distilled, query-relevant context to your LLM — not a bag of raw fragments. Multi-tenant isolation, S3 persistence, and three retrieval tiers built for production.",
    bullets: [
      "CAR-0 · CAR-1 · CAR-1.5 retrieval systems",
      "Engram n-gram + semantic re-ranking filter",
      "STAN-prefilled context distillation",
      "Multi-tenant isolated Cosavu Index + Store",
      "Safety moderation on every query",
    ],
    stat: { value: "34.8%", label: "context accuracy lift" },
    href: "/products/dataapi",
    pricingHref: "/pricing/dataapi",
  },
]

export default function ProductsPage() {
  return (
    <div className="w-full bg-background">

      {/* ── Header ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-24">
        <div className="max-w-2xl space-y-5">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Products</p>
          <h1 className="font-mono text-4xl font-normal leading-tight tracking-tight text-foreground sm:text-5xl">
            Two products.<br />
            <span className="bg-[#3EFFFC] text-black px-2 py-0.5">One infrastructure</span> company.
          </h1>
          <p className="font-mono text-sm leading-relaxed text-muted-foreground">
            Cosavu ships two composable APIs. Use one or both — they&apos;re designed to work together as the context intelligence infrastructure in front of any LLM deployment.
          </p>
        </div>
      </section>

      {/* ── Product cards ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 pb-24">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {products.map((p) => (
            <div key={p.slug}
              className="flex flex-col gap-8 border border-border bg-background p-10 hover:bg-foreground/3 transition-colors duration-200">

              <div className="space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {p.name}
                </span>
                <h2 className="font-mono text-2xl font-normal leading-snug text-foreground">
                  {p.tagline}
                </h2>
              </div>

              <p className="font-mono text-xs leading-relaxed text-muted-foreground">
                {p.description}
              </p>

              <div>
                <div className="font-mono text-3xl text-foreground">{p.stat.value}</div>
                <div className="font-mono text-[10px] uppercase tracking-wide mt-1 text-muted-foreground">
                  {p.stat.label}
                </div>
              </div>

              <ul className="space-y-2">
                {p.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 font-mono text-xs text-muted-foreground">
                    <span className="mt-0.5 text-foreground">›</span>
                    {b}
                  </li>
                ))}
              </ul>

              <div className="flex gap-3 mt-auto">
                <Button size="sm" asChild>
                  <Link href={p.href}>Explore {p.name}</Link>
                </Button>
                <Button size="sm" variant="outline" asChild>
                  <Link href={p.pricingHref}>Pricing</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Better together ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 pb-24">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 items-center">
          <div className="space-y-5">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Better together</p>
            <h2 className="font-mono text-3xl font-normal leading-tight text-foreground">
              ContextAPI + DataAPI —<br /><span className="bg-[#3EFFFC] text-black px-2 py-0.5">full stack</span> context intelligence.
            </h2>
          </div>
          <div className="space-y-4 font-mono text-sm leading-relaxed text-muted-foreground">
            <p>
              Run DataAPI to retrieve distilled, query-relevant context from your knowledge base. Pipe that context through ContextAPI before it reaches your LLM — compressing it further and enforcing token budgets.
            </p>
            <p>
              The result: your model receives a lean, structured, governance-checked payload. No prompt injection vectors. No runaway token storms. No glue code.
            </p>
            <p className="text-foreground font-semibold">Full stack context intelligence — in two API calls.</p>
          </div>
        </div>
      </section>

    </div>
  )
}
