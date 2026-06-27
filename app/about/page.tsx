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

export default function AboutPage() {
  return (
    <div className="w-full bg-background">

      {/* ── Hero ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 pt-24 lg:pt-40 pb-20 lg:pb-32">
        <div className="max-w-3xl space-y-12">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">About</p>
          <h1 className="font-mono text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.05] tracking-tight text-foreground">
            We&apos;re the<br />
            <span className="bg-blue-600 text-white px-2 py-1">infrastructure company</span><br />
            behind every LLM.
          </h1>
          <p className="font-mono text-base leading-loose text-muted-foreground max-w-md">
            Cosavu is a small, opinionated team building the context intelligence infrastructure that powers production LLM workloads — so the model gets exactly what it needs and nothing more.
          </p>
        </div>
      </section>

      {/* ── Story ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="grid grid-cols-1 gap-20 lg:grid-cols-[1fr_1.6fr] items-start">
          <div className="space-y-5 lg:sticky lg:top-32">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Our story</p>
            <h2 className="font-mono text-3xl sm:text-4xl font-normal text-foreground leading-[1.15]">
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
              So we spent three years building the missing infrastructure. Not a wrapper. Not a framework. An actual infrastructure company: a trained RL compression engine, a hybrid retrieval system, a typed prompt compiler, a production agent runtime.
            </p>
            <p className="text-foreground">
              That&apos;s Cosavu. Three products. One infrastructure company. Built so you never have to.
            </p>
          </div>
        </div>
      </section>

      {/* ── Principles ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="mb-20 max-w-xl space-y-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Principles</p>
          <h2 className="font-mono text-3xl sm:text-4xl font-normal text-foreground leading-[1.15]">
            How we<br /><span className="bg-blue-600 text-white px-2 py-1">work</span>.
          </h2>
        </div>
        <div className="space-y-3">
          {principles.map((p) => (
            <div key={p.n} className="border border-border p-6 sm:p-8 lg:p-10 xl:p-12 hover:bg-foreground/3 transition-colors duration-150">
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

      {/* ── CTA ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="border border-border p-8 sm:p-12 lg:p-16 xl:p-20 flex flex-col items-center gap-8 text-center">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Join us</p>
          <h2 className="font-mono text-3xl font-normal text-foreground leading-[1.15]">
            Want to build the<br />
            <span className="bg-blue-600 text-white px-2 py-1">infrastructure</span> with us?
          </h2>
          <p className="font-mono text-sm text-muted-foreground max-w-sm leading-loose">
            We&apos;re hiring across research, engineering, and go-to-market. Remote-friendly with hubs in San Francisco and Bangalore.
          </p>
          <div className="flex flex-wrap gap-3 mt-2">
            <Button size="sm" asChild><Link href="/careers">See open roles</Link></Button>
            <Button size="sm" variant="outline" asChild><Link href="/contact">Get in touch</Link></Button>
          </div>
        </div>
      </section>

    </div>
  )
}
