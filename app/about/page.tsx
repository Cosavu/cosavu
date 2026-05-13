import Link from "next/link"
import { Button } from "@/components/ui/button"

const principles = [
  {
    n: "01",
    title: "First principles, not wrappers",
    body: "We don't repackage someone else's models with a clever UI. STAN-1-Mini, the Engram filter, the PromptIR compiler — every piece is built from scratch, in-house, for production.",
  },
  {
    n: "02",
    title: "Measure what ships",
    body: "Benchmarks are interesting. Production p99s are real. We optimise for the latter even when it makes the former look worse.",
  },
  {
    n: "03",
    title: "Cost is a feature",
    body: "If we can't make it cheaper than what you'd build yourself, we haven't done our job. Predictable bills are a design constraint, not an afterthought.",
  },
  {
    n: "04",
    title: "Boring infrastructure",
    body: "Customers shouldn't have to think about us. Multi-region failover, signed update bundles, transparent status pages. The least interesting kind of vendor to operate.",
  },
]

const team = [
  { name: "Maya Iyer", role: "Co-founder, CEO", bio: "Previously infra at Stripe and Anthropic." },
  { name: "Daniel Park", role: "Co-founder, CTO", bio: "Built the retrieval stack at a Series-C search company." },
  { name: "Asha Krishnan", role: "Head of Research", bio: "PhD in RL from Stanford. Authored the STAN line of work." },
  { name: "Tomás Reyes", role: "Head of Engineering", bio: "Twelve years across distributed systems and inference." },
  { name: "Priya Naidu", role: "Head of Design", bio: "Design systems lead at two fintech unicorns." },
  { name: "Ben Hartley", role: "Head of GTM", bio: "Sold AI infrastructure into Fortune 500 for a decade." },
]

const investors = ["Sequoia", "Index Ventures", "Lightspeed", "South Park Commons", "AI Grant"]

export default function AboutPage() {
  return (
    <div className="w-full bg-background">

      {/* ── Hero ── */}
      <section className="mx-auto w-full max-w-7xl px-12 pt-40 pb-32">
        <div className="max-w-3xl space-y-12">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">About</p>
          <h1 className="font-mono text-5xl sm:text-6xl font-normal leading-[1.05] tracking-tight text-foreground">
            We&apos;re building the<br />
            <span className="bg-blue-600 text-white px-2 py-1">context layer</span><br />
            for every LLM.
          </h1>
          <p className="font-mono text-base leading-loose text-muted-foreground max-w-md">
            Cosavu is a small, opinionated team building the infrastructure that sits between your application and any large language model — so the model gets exactly what it needs and nothing more.
          </p>
        </div>
      </section>

      {/* ── Story ── */}
      <section className="mx-auto w-full max-w-7xl px-12 py-32">
        <div className="grid grid-cols-1 gap-20 lg:grid-cols-[1fr_1.6fr] items-start">
          <div className="space-y-5 lg:sticky lg:top-32">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Our story</p>
            <h2 className="font-mono text-4xl font-normal text-foreground leading-[1.15]">
              Three years before<br />we wrote a <span className="bg-blue-600 text-white px-2 py-1">single line</span>.
            </h2>
          </div>
          <div className="space-y-8 font-mono text-sm leading-loose text-muted-foreground max-w-2xl">
            <p>
              In 2022 we kept hitting the same wall on every AI project. The model wasn&apos;t the bottleneck. The retrieval was. The prompt was. The cost was. The latency was. Everything <em>around</em> the model.
            </p>
            <p>
              We tried every off-the-shelf RAG library. Every prompt-compression hack. Every framework promising to make agents reliable. They worked in demos. They fell apart at 10× scale.
            </p>
            <p>
              So we spent three years building the missing layer. Not a wrapper. Not a framework. The actual infrastructure: a trained RL compression engine, a hybrid retrieval system, a typed prompt compiler, a production agent runtime.
            </p>
            <p className="text-foreground">
              That&apos;s Cosavu. Three products. One intelligence layer. Built so you never have to.
            </p>
          </div>
        </div>
      </section>

      {/* ── Principles ── */}
      <section className="mx-auto w-full max-w-7xl px-12 py-32">
        <div className="mb-20 max-w-xl space-y-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Principles</p>
          <h2 className="font-mono text-4xl font-normal text-foreground leading-[1.15]">
            How we<br /><span className="bg-blue-600 text-white px-2 py-1">work</span>.
          </h2>
        </div>
        <div className="space-y-3">
          {principles.map((p) => (
            <div key={p.n} className="border border-border p-10 lg:p-12 hover:bg-foreground/3 transition-colors duration-150">
              <div className="grid grid-cols-1 lg:grid-cols-[120px_1fr] gap-6 lg:gap-12">
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/60">{p.n}</p>
                <div className="space-y-5 max-w-2xl">
                  <h3 className="font-mono text-2xl font-normal text-foreground leading-snug">{p.title}</h3>
                  <p className="font-mono text-sm text-muted-foreground leading-loose">{p.body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Team ── */}
      <section className="mx-auto w-full max-w-7xl px-12 py-32">
        <div className="mb-20 max-w-xl space-y-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Team</p>
          <h2 className="font-mono text-4xl font-normal text-foreground leading-[1.15]">
            The people<br /><span className="bg-blue-600 text-white px-2 py-1">behind it</span>.
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {team.map((m) => (
            <div key={m.name} className="border border-border p-8 hover:bg-foreground/3 transition-colors duration-150">
              <div className="size-12 border border-border bg-foreground/5 mb-6" />
              <p className="font-mono text-sm font-semibold text-foreground">{m.name}</p>
              <p className="font-mono text-xs text-muted-foreground mt-1">{m.role}</p>
              <p className="font-mono text-[11px] text-muted-foreground mt-4 leading-relaxed">{m.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Backed by ── */}
      <section className="mx-auto w-full max-w-7xl px-12 py-32">
        <div className="border-y border-border py-16 text-center">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-10">Backed by</p>
          <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-6">
            {investors.map((inv) => (
              <p key={inv} className="font-mono text-base text-foreground/70">{inv}</p>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="mx-auto w-full max-w-7xl px-12 py-32">
        <div className="border border-border p-16 lg:p-20 flex flex-col items-center gap-8 text-center">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Join us</p>
          <h2 className="font-mono text-3xl font-normal text-foreground leading-[1.15]">
            Want to build the<br />
            <span className="bg-blue-600 text-white px-2 py-1">context layer</span> with us?
          </h2>
          <p className="font-mono text-sm text-muted-foreground max-w-sm leading-loose">
            We&apos;re hiring across research, engineering, and go-to-market. Remote-friendly with hubs in San Francisco and Bangalore.
          </p>
          <div className="flex gap-3 mt-2">
            <Button size="sm" asChild><Link href="/careers">See open roles</Link></Button>
            <Button size="sm" variant="outline" asChild><Link href="/contact">Get in touch</Link></Button>
          </div>
        </div>
      </section>

    </div>
  )
}
