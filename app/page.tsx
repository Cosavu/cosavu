import Link from "next/link"
import { Zap, TrendingDown, Target, BarChart3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DemoSection } from "@/components/demo-section"
import { FeaturesSection } from "@/components/features-section"

export default function Page() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto flex w-full max-w-7xl flex-col justify-center gap-8 px-12 py-24 lg:min-h-[calc(100svh-3.5rem)]">
        <h1 className="font-mono text-4xl font-normal leading-tight tracking-tight text-foreground sm:text-5xl">
          Give your LLM <br /> <span className="bg-blue-600 text-white px-2 py-1">Context Intelligence</span> <br /> not just tokens.
        </h1>

        <div className="flex items-center gap-3">
          <Button size="sm" asChild>
            <Link href="/products">Explore products</Link>
          </Button>
          <Button size="sm" variant="outline" asChild>
            <Link href="/pricing">Pricing</Link>
          </Button>
        </div>

        <p className="font-mono text-sm leading-relaxed text-muted-foreground max-w-md">
          Cosavu sits between your application and any LLM. It slashes latency, collapses compute cost, and delivers deep context — at any scale.
        </p>
      </section>

      {/* ── Trusted by industry leaders ── */}
      <section className="mx-auto w-full max-w-7xl px-12 pb-20">
        <div className="border-y border-border py-14">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground text-center mb-10">
            Trusted by industry leaders
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-20 gap-y-10">

            {/* NVIDIA — Simple Icons SVG */}
            <div className="flex items-center text-[#76B900]" aria-label="NVIDIA">
              <svg
                role="img"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                className="h-9 w-9"
                fill="currentColor"
              >
                <title>NVIDIA</title>
                <path d="M8.948 8.798v-1.43a6.7 6.7 0 0 1 .424-.018c3.922-.124 6.493 3.374 6.493 3.374s-2.774 3.851-5.75 3.851c-.398 0-.787-.062-1.158-.185v-4.346c1.528.185 1.837.857 2.747 2.385l2.04-1.714s-1.49-1.952-3.997-1.952a5.99 5.99 0 0 0-.8.044m0-4.726v2.138l.424-.027c5.45-.185 9.01 4.47 9.01 4.47s-4.08 4.964-8.33 4.964a5.93 5.93 0 0 1-1.095-.097v1.325c.317.045.635.071.97.071 3.957 0 6.82-2.023 9.59-4.408.46.371 2.34 1.263 2.728 1.66-2.632 2.207-8.764 3.984-12.253 3.984-.336 0-.654-.018-.972-.053v1.864H24V4.072zm0 10.314v1.131c-3.657-.654-4.673-4.461-4.673-4.461s1.758-1.944 4.673-2.262v1.245h-.009c-1.528-.185-2.73 1.246-2.73 1.246s.68 2.421 2.74 3.1M2.97 10.42s2.173-3.205 6.51-3.54V5.713C4.665 6.094 0 10.05 0 10.05s2.642 7.638 8.948 8.232v-1.236c-4.628-.583-5.978-5.625-5.978-5.625Z" />
              </svg>
              <span className="ml-3 font-sans font-bold tracking-tight text-2xl leading-none">NVIDIA</span>
            </div>

            {/* MongoDB — Simple Icons SVG */}
            <div className="flex items-center text-[#00684A]" aria-label="MongoDB">
              <svg
                role="img"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                className="h-9 w-9"
                fill="currentColor"
              >
                <title>MongoDB</title>
                <path d="M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z" />
              </svg>
              <span className="ml-3 font-sans font-bold tracking-tight text-2xl leading-none">MongoDB</span>
            </div>

          </div>
        </div>
      </section>

      <section className="w-full bg-gradient-to-r from-yellow-300 to-yellow-400 py-6 overflow-hidden">
        <div className="relative whitespace-nowrap">
          <div className="flex gap-8 animate-scroll">
            <div className="text-black font-mono font-bold text-sm flex-shrink-0">NOT A WRAPPER</div>
            <div className="text-black font-mono font-bold text-sm flex-shrink-0">3 YEARS OF RESEARCH</div>
            <div className="text-black font-mono font-bold text-sm flex-shrink-0">NOT BUILT ON OPENSOURCE</div>
            <div className="text-black font-mono font-bold text-sm flex-shrink-0">BUILT FROM FIRST PRINCIPLES</div>
            <div className="text-black font-mono font-bold text-sm flex-shrink-0">INTELLIGENCE AT SCALE</div>
            <div className="text-black font-mono font-bold text-sm flex-shrink-0">NOT A WRAPPER</div>
            <div className="text-black font-mono font-bold text-sm flex-shrink-0">3 YEARS OF RESEARCH</div>
            <div className="text-black font-mono font-bold text-sm flex-shrink-0">NOT BUILT ON OPENSOURCE</div>
            <div className="text-black font-mono font-bold text-sm flex-shrink-0">BUILT FROM FIRST PRINCIPLES</div>
            <div className="text-black font-mono font-bold text-sm flex-shrink-0">INTELLIGENCE AT SCALE</div>
            <div className="text-black font-mono font-bold text-sm flex-shrink-0">NOT A WRAPPER</div>
            <div className="text-black font-mono font-bold text-sm flex-shrink-0">3 YEARS OF RESEARCH</div>
            <div className="text-black font-mono font-bold text-sm flex-shrink-0">NOT BUILT ON OPENSOURCE</div>
            <div className="text-black font-mono font-bold text-sm flex-shrink-0">BUILT FROM FIRST PRINCIPLES</div>
            <div className="text-black font-mono font-bold text-sm flex-shrink-0">INTELLIGENCE AT SCALE</div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-12 py-24">
        <div className="font-mono text-xs leading-relaxed text-foreground">
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <div className="border border-foreground p-4 rounded min-w-[150px] text-center">
              <div className="font-semibold">█ YOUR ENVIRONMENT</div>
            </div>

            <div className="text-foreground text-xl">→</div>

            <div className="border border-foreground p-4 rounded min-w-[150px] text-center">
              <div className="font-semibold">█ COSAVU CONTEXT LAYER</div>
            </div>

            <div className="text-foreground text-xl">→</div>

            <div className="border border-foreground p-4 rounded min-w-[150px] text-center">
              <div className="font-semibold">█ ANY LLM</div>
            </div>
          </div>
        </div>
      </section>

      {/* Demo section — moved above stats */}
      <DemoSection />

      {/* Stats */}
      <section className="mx-auto w-full max-w-7xl px-12 py-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              Icon: Zap,
              value: "15–20ms",
              label: "Sub-frame latency",
              description: "Round-trip context optimization in under one render frame.",
            },
            {
              Icon: TrendingDown,
              value: "45–50%",
              label: "Compute cost cut",
              description: "Pay nearly half of what you'd send to the LLM provider.",
            },
            {
              Icon: Target,
              value: "34.8%",
              label: "Context accuracy lift",
              description: "Cleaner context in, sharper answers out — measured on RAG bench.",
            },
            {
              Icon: BarChart3,
              value: "3×",
              label: "Throughput scale",
              description: "Same hardware, three times the requests. Vertical or horizontal.",
            },
          ].map(({ Icon, value, label, description }) => (
            <div key={label} className="flex flex-col gap-5 border border-border bg-background p-6">
              <div className="flex size-10 items-center justify-center border border-border text-foreground">
                <Icon className="size-5" strokeWidth={1.5} />
              </div>
              <div className="space-y-2">
                <div className="font-mono text-3xl font-normal tracking-tight text-foreground">
                  {value}
                </div>
                <div className="font-mono text-sm font-semibold text-foreground">{label}</div>
                <p className="font-mono text-xs leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Enterprise ── */}
      <section className="mx-auto w-full max-w-7xl px-12 py-24">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1.6fr] items-start">
          <div className="space-y-6">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Enterprise</p>
            <h2 className="font-mono text-3xl font-normal leading-tight text-foreground">
              Built for <span className="bg-blue-600 text-white px-2 py-1">production scale</span>.<br />
              Trusted on day one.
            </h2>
            <p className="font-mono text-sm text-muted-foreground leading-relaxed max-w-sm">
              Cosavu ships with the controls security teams require — strict tenant isolation, full audit trails, SSO, and self-hosted deployment options.
            </p>
            <div className="pt-2">
              <Button size="sm" variant="outline" asChild>
                <a href="https://calendly.com/cosavu/30min" target="_blank" rel="noopener noreferrer">Talk to sales</a>
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { title: "Multi-tenant isolation", body: "Per-tenant collections with isolated indices and namespaces. No shared data planes, ever." },
              { title: "SOC 2 Type II", body: "Audited security controls, continuous monitoring, and quarterly penetration testing." },
              { title: "SSO + RBAC", body: "SAML, OIDC, and SCIM provisioning. Fine-grained role permissions on every endpoint." },
              { title: "Self-hosted available", body: "Deploy in your VPC or fully on-prem. Air-gapped installations supported on request." },
              { title: "Audit trails", body: "Every API call signed, logged, and searchable. 90-day retention by default, longer on request." },
              { title: "99.99% SLA", body: "Multi-region failover, public status page, and transparent post-incident reports." },
            ].map((item) => (
              <div key={item.title} className="border border-border p-5 hover:bg-foreground/3 transition-colors duration-150">
                <p className="font-mono text-xs font-semibold text-foreground">{item.title}</p>
                <p className="font-mono text-[11px] text-muted-foreground mt-2 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Performance ── */}
      <section className="mx-auto w-full max-w-7xl px-12 py-24">
        <div className="mb-12 max-w-lg space-y-3">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Performance</p>
          <h2 className="font-mono text-3xl font-normal text-foreground">
            Numbers that <span className="bg-blue-600 text-white px-2 py-1">actually matter</span>.
          </h2>
          <p className="font-mono text-sm text-muted-foreground leading-relaxed">
            Measured under real production load — not synthetic benchmarks. Every metric reported at p99.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: "p50 latency", value: "18ms", detail: "Round-trip context optimisation in under one render frame.", fill: 92 },
            { label: "Throughput", value: "12k", detail: "Concurrent req/s per node — scales linearly across replicas.", fill: 78 },
            { label: "Uptime SLA", value: "99.99%", detail: "Multi-region failover. Public status page reports every incident.", fill: 100 },
            { label: "Cost reduction", value: "45–50%", detail: "Average tokens-to-LLM reduction across production workloads.", fill: 50 },
          ].map((m) => (
            <div key={m.label} className="border border-border p-6 hover:bg-foreground/3 transition-colors duration-150">
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-3">{m.label}</p>
              <p className="font-mono text-3xl text-foreground tabular-nums">{m.value}</p>
              <div className="mt-4 h-[3px] bg-foreground/8 overflow-hidden">
                <div className="h-full bg-blue-600 transition-all duration-700" style={{ width: `${m.fill}%` }} />
              </div>
              <p className="font-mono text-[11px] text-muted-foreground mt-4 leading-relaxed">{m.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <FeaturesSection />

      {/* ── Final CTA ── */}
      <section className="mx-auto w-full max-w-7xl px-12 pb-32">
        <div
          className="relative overflow-hidden border border-border bg-cover bg-center p-8 md:p-16 lg:p-20"
          style={{ backgroundImage: "url(/bg2.png)" }}
        >
          <div className="border border-border bg-background grid grid-cols-1 gap-12 p-10 md:p-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:p-16 items-center">

            {/* Left — copy + CTAs */}
            <div className="space-y-8">
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Ship today</p>

              <h2 className="font-mono text-4xl lg:text-5xl font-normal text-foreground leading-[1.1]">
                Stop paying for<br />
                tokens you don&apos;t need.<br />
                <span className="bg-blue-600 text-white px-2 py-1">Start with Cosavu</span>.
              </h2>

              <p className="font-mono text-sm text-muted-foreground leading-relaxed max-w-md">
                Free tier covers your first 1M tokens saved. No credit card required. Drop in front of any LLM in three lines.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button size="sm" asChild><a href="https://console.cosavu.com">Get API key</a></Button>
                <Button size="sm" variant="outline" asChild><a href="https://calendly.com/cosavu/30min" target="_blank" rel="noopener noreferrer">Talk to sales</a></Button>
                <Button size="sm" variant="ghost" asChild><Link href="/docs">Read docs →</Link></Button>
              </div>
            </div>

            {/* Right — terminal mock */}
            <div className="border border-border bg-foreground text-background font-mono text-xs shadow-2xl">
              <div className="flex items-center justify-between border-b border-background/10 px-4 py-2.5">
                <span className="text-background/40">~ /your-app</span>
                <div className="flex gap-1.5">
                  <span className="size-2 rounded-full bg-background/15" />
                  <span className="size-2 rounded-full bg-background/15" />
                  <span className="size-2 rounded-full bg-background/15" />
                </div>
              </div>
              <div className="p-5 space-y-2.5 leading-relaxed">
                <div>
                  <span className="text-background/40">$ </span>
                  <span className="text-background">npm install @cosavu/sdk</span>
                </div>
                <div className="text-emerald-400/80">✓ added 1 package in 0.8s</div>

                <div className="pt-3 text-background/40">// then, in three lines:</div>

                <div>
                  <span className="text-blue-400">import</span>{" "}
                  <span className="text-background">{"{ Cosavu }"}</span>{" "}
                  <span className="text-blue-400">from</span>{" "}
                  <span className="text-green-400">&quot;@cosavu/sdk&quot;</span>
                </div>

                <div>
                  <span className="text-blue-400">const</span>{" "}
                  <span className="text-background">cosavu</span> ={" "}
                  <span className="text-blue-400">new</span>{" "}
                  <span className="text-violet-400">Cosavu</span>()
                </div>

                <div>
                  <span className="text-blue-400">const</span>{" "}
                  <span className="text-background">result</span> ={" "}
                  <span className="text-blue-400">await</span>{" "}
                  <span className="text-background">cosavu.context.optimize(prompt)</span>
                </div>

                <div className="pt-2 text-background/40">// → 58% smaller prompt, same intent</div>

                <div className="pt-3 flex items-center gap-2 text-emerald-400/80">
                  <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  ready to ship
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
