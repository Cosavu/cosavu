import Link from "next/link"
import { Button } from "@/components/ui/button"

const valueProps = [
  {
    n: "01",
    title: "Strict tenant isolation",
    body: "Every customer collection lives in its own namespace with isolated indices and storage. There is no shared data plane between tenants — not at the index layer, not at the embedding layer, not at the cache. One tenant cannot read, query, or even infer the existence of another.",
  },
  {
    n: "02",
    title: "Audit everything",
    body: "Every API call is signed, timestamped, and persisted to an immutable audit log with 90-day default retention. Search by user, by endpoint, by IP, by tenant. Stream the log to your SIEM via webhook. Required for SOC 2, available out of the box.",
  },
  {
    n: "03",
    title: "Deploy anywhere",
    body: "Use Cosavu's managed cloud, deploy into your own VPC with a single Terraform module, or run fully air-gapped on-prem. The same API surface, the same SDKs, the same SLA. We support whichever model your security team requires.",
  },
  {
    n: "04",
    title: "Predictable cost",
    body: "Annual contracts with capacity-based pricing — not per-token surprises. We include a token budget enforcement layer so a runaway agent never breaks your spend. Procurement-friendly, finance-friendly, predictable on day 365.",
  },
]

const compliance = [
  { tag: "SOC 2 Type II", status: "In progress", body: "Audit underway with a Big Four firm. Type I report available under NDA; Type II expected Q3 2026." },
  { tag: "ISO 27001", status: "In progress", body: "Information security management system implementation in progress. Certification expected Q4 2026." },
]

const deployments = [
  {
    label: "Cloud",
    title: "Cosavu-managed",
    desc: "We run it. You ship. Multi-region failover, automatic upgrades, 99.99% SLA. Best for teams that want zero operational overhead.",
    detail: ["Multi-region active-active", "Automatic security patching", "24/7 on-call response"],
  },
  {
    label: "VPC",
    title: "Your cloud",
    desc: "Deploy into your AWS, GCP, or Azure account with a single Terraform module. Your data never leaves your VPC. We handle upgrades over a private control channel.",
    detail: ["Single-tenant deployment", "Your VPC, your KMS keys", "Private control plane upgrades"],
  },
  {
    label: "On-prem",
    title: "Air-gapped",
    desc: "Fully self-hosted on your infrastructure. No outbound calls to Cosavu. Updates delivered as signed bundles. For regulated industries and classified workloads.",
    detail: ["Zero outbound network calls", "Signed update bundles", "Dedicated solution architect"],
  },
]

const included = [
  { label: "99.99% uptime SLA", body: "Backed by service credits. Public status page." },
  { label: "24/7 priority support", body: "Engineer-staffed. P0 response within 15 minutes." },
  { label: "Dedicated account team", body: "Solution architect + customer success engineer." },
  { label: "Security review support", body: "We complete vendor questionnaires within 5 days." },
  { label: "Custom data retention", body: "Configure per tenant — from 24 hours to indefinite." },
  { label: "Quarterly business reviews", body: "Roadmap previews, usage analysis, capacity planning." },
]

export default function EnterprisePage() {
  return (
    <div className="w-full bg-background">

      {/* ── Hero ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 pt-24 lg:pt-40 pb-20 lg:pb-32">
        <div className="max-w-3xl space-y-12">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Enterprise</p>
          <h1 className="font-mono text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.05] tracking-tight text-foreground">
            For the teams that<br />
            can&apos;t afford to <span className="bg-[#3EFFFC] text-black px-2 py-0.5">guess</span>.
          </h1>
          <p className="font-mono text-base leading-relaxed text-muted-foreground max-w-md">
            Cosavu Enterprise is the same platform you&apos;ve already tried — wrapped in the controls, support, and contracts your security and procurement teams require to sign.
          </p>
          <div className="flex flex-wrap gap-3 pt-4">
            <Button size="sm" asChild><a href="https://calendly.com/cosavu/30min" target="_blank" rel="noopener noreferrer">Talk to sales</a></Button>
            <Button size="sm" variant="outline" asChild><Link href="#deploy">See deployment options</Link></Button>
          </div>
        </div>
      </section>

      {/* ── Value props ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-24 lg:py-40">
        <div className="mb-24 max-w-xl space-y-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Why teams switch</p>
          <h2 className="font-mono text-3xl sm:text-4xl font-normal text-foreground leading-[1.15]">
            Four reasons we win<br />
            <span className="bg-[#3EFFFC] text-black px-2 py-0.5">enterprise reviews</span>.
          </h2>
        </div>

        <div className="space-y-2 lg:space-y-3">
          {valueProps.map((v) => (
            <div key={v.n} className="border border-border p-6 sm:p-8 lg:p-10 xl:p-14 hover:bg-foreground/3 transition-colors duration-150">
              <div className="grid grid-cols-1 lg:grid-cols-[120px_1fr] gap-8 lg:gap-16">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/60">{v.n}</p>
                </div>
                <div className="space-y-6 max-w-2xl">
                  <h3 className="font-mono text-2xl font-normal text-foreground leading-snug">{v.title}</h3>
                  <p className="font-mono text-sm text-muted-foreground leading-loose">{v.body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Compliance ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-24 lg:py-40">
        <div className="grid grid-cols-1 gap-24 lg:grid-cols-[1fr_1.4fr] items-start">

          <div className="space-y-8 lg:sticky lg:top-32">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Compliance</p>
            <h2 className="font-mono text-3xl sm:text-4xl font-normal text-foreground leading-[1.15]">
              Certified, audited,<br />
              <span className="bg-[#3EFFFC] text-black px-2 py-0.5">verifiable</span>.
            </h2>
            <p className="font-mono text-sm leading-loose text-muted-foreground max-w-sm">
              Every standard your CISO will ask about. Reports and DPAs available under NDA — usually within an hour of your request.
            </p>
            <div className="pt-4">
              <Button size="sm" variant="outline" asChild><Link href="/contact">Request reports</Link></Button>
            </div>
          </div>

          <div className="space-y-3">
            {compliance.map((c) => (
              <div key={c.tag} className="border border-border p-8 hover:bg-foreground/3 transition-colors duration-150">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <p className="font-mono text-sm font-semibold text-foreground">{c.tag}</p>
                  <span className="font-mono text-[9px] uppercase tracking-widest px-2 py-1 border border-yellow-300 text-yellow-700">
                    {c.status}
                  </span>
                </div>
                <p className="font-mono text-[12px] text-muted-foreground mt-3 leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── Deployment ── */}
      <section id="deploy" className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-24 lg:py-40">
        <div className="mb-24 max-w-xl space-y-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Deployment</p>
          <h2 className="font-mono text-3xl sm:text-4xl font-normal text-foreground leading-[1.15]">
            Three ways to run it.<br />
            <span className="bg-[#3EFFFC] text-black px-2 py-0.5">Same API.</span>
          </h2>
          <p className="font-mono text-sm text-muted-foreground leading-loose pt-2">
            Pick whichever your security team is comfortable with. Migrate between modes without rewriting a single line of integration code.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
          {deployments.map((d) => (
            <div key={d.label} className="border border-border p-10 flex flex-col gap-8 hover:bg-foreground/3 transition-colors duration-150">
              <div className="space-y-3">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#3EFFFC]">{d.label}</p>
                <h3 className="font-mono text-xl text-foreground">{d.title}</h3>
              </div>
              <p className="font-mono text-sm text-muted-foreground leading-loose">{d.desc}</p>
              <ul className="space-y-3 mt-auto">
                {d.detail.map((x) => (
                  <li key={x} className="flex items-start gap-3 font-mono text-xs text-muted-foreground">
                    <span className="text-foreground shrink-0 mt-0.5">›</span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── What's included ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-24 lg:py-40">
        <div className="mb-24 max-w-xl space-y-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">What&apos;s included</p>
          <h2 className="font-mono text-3xl sm:text-4xl font-normal text-foreground leading-[1.15]">
            Every Enterprise plan,<br />
            <span className="bg-[#3EFFFC] text-black px-2 py-0.5">no upsells</span>.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {included.map((i) => (
            <div key={i.label} className="border border-border p-8 hover:bg-foreground/3 transition-colors duration-150">
              <p className="font-mono text-sm font-semibold text-foreground">{i.label}</p>
              <p className="font-mono text-[12px] text-muted-foreground mt-3 leading-relaxed">{i.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Quote ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-24 lg:py-40">
        <div className="border border-border p-8 sm:p-12 lg:p-16 xl:p-20 max-w-4xl mx-auto space-y-12">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Customer</p>
          <blockquote className="font-mono text-2xl lg:text-3xl text-foreground leading-snug">
            &ldquo;We replaced four separate vendors with Cosavu. The procurement review was the easiest one we&apos;ve ever done — they answered every question in our security questionnaire in under a week.&rdquo;
          </blockquote>
          <div className="space-y-1">
            <p className="font-mono text-sm text-foreground">Sarah Chen</p>
            <p className="font-mono text-xs text-muted-foreground">Head of AI Platform · Northwind</p>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-24 lg:py-40">
        <div className="border border-border p-8 sm:p-12 lg:p-16 xl:p-20 flex flex-col items-center gap-10 text-center">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Get started</p>
          <h2 className="font-mono text-3xl sm:text-4xl font-normal text-foreground leading-[1.15]">
            Let&apos;s set up<br />
            a <span className="bg-[#3EFFFC] text-black px-2 py-0.5">technical review</span>.
          </h2>
          <p className="font-mono text-sm text-muted-foreground max-w-sm leading-loose">
            Bring your security and architecture teams. We&apos;ll walk through deployment, isolation, and integration — and answer every question on the call.
          </p>
          <div className="flex flex-wrap gap-3 mt-4">
            <Button size="sm" asChild><a href="https://calendly.com/cosavu/30min" target="_blank" rel="noopener noreferrer">Talk to sales</a></Button>
            <Button size="sm" variant="outline" asChild><Link href="/products">Explore products</Link></Button>
          </div>
        </div>
      </section>

    </div>
  )
}
