import Link from "next/link"

type Change = { type: "added" | "changed" | "fixed" | "breaking" | "deprecated"; text: string }

type Release = {
  version: string
  date: string
  tag?: "Stable" | "Beta" | "Deprecated"
  changes: Change[]
}

const releases: Release[] = [
  {
    version: "1.7.0",
    date: "2026-04-22",
    tag: "Stable",
    changes: [
      { type: "added", text: "STAN-1-Mini policy model upgraded — average compression improved from 45% to 50%." },
      { type: "added", text: "DataAPI ingest endpoint now supports DOCX, PPTX, and XLSX out of the box." },
      { type: "changed", text: "Default retry policy is now exponential with jitter (was linear)." },
      { type: "fixed", text: "Rare race condition in streaming agent responses on Node.js 18." },
    ],
  },
  {
    version: "1.6.2",
    date: "2026-04-08",
    changes: [
      { type: "fixed", text: "ContextAPI parse endpoint occasionally returned empty IDENTITY blocks for prompts under 50 tokens." },
      { type: "fixed", text: "Python SDK timeout default was incorrectly 30s — restored to documented 60s." },
    ],
  },
  {
    version: "1.6.0",
    date: "2026-03-21",
    tag: "Stable",
    changes: [
      { type: "added", text: "VexaAgent private beta opened. Request access via your account team." },
      { type: "added", text: "New mode parameter on optimize — 'auto' | 'aggressive' | 'light'." },
      { type: "changed", text: "DataAPI CAR-1.5 distillation latency reduced by ~30% across all tenants." },
      { type: "deprecated", text: "Legacy /v0 endpoints scheduled for removal on 2026-09-01." },
    ],
  },
  {
    version: "1.5.0",
    date: "2026-02-14",
    changes: [
      { type: "breaking", text: "ingest endpoint now returns a job ID and runs asynchronously. Sync mode available with sync=true." },
      { type: "added", text: "Idempotency-Key header support on all write endpoints." },
      { type: "added", text: "Bun runtime officially supported in TypeScript SDK." },
    ],
  },
  {
    version: "1.4.1",
    date: "2026-01-30",
    changes: [
      { type: "fixed", text: "Rate-limit headers were missing on 200 responses for DataAPI query." },
      { type: "fixed", text: "Edge runtime compatibility for Cloudflare Workers." },
    ],
  },
  {
    version: "1.4.0",
    date: "2026-01-15",
    tag: "Stable",
    changes: [
      { type: "added", text: "Engram filter — 7-signal hybrid re-ranking on CAR-1 retrieval." },
      { type: "added", text: "Tenant-level token budget caps." },
      { type: "changed", text: "Quickstart guide rewritten with end-to-end TypeScript and Python examples." },
    ],
  },
  {
    version: "1.3.0",
    date: "2025-12-09",
    changes: [
      { type: "added", text: "Multi-region failover for managed cloud deployments (US, EU, APAC)." },
      { type: "added", text: "Streaming responses for ContextAPI optimize endpoint." },
    ],
  },
  {
    version: "1.0.0",
    date: "2025-10-01",
    tag: "Stable",
    changes: [
      { type: "added", text: "General availability. ContextAPI and DataAPI stable. Backwards compatibility guaranteed within 1.x." },
    ],
  },
]

const typeStyles: Record<Change["type"], { label: string; cls: string }> = {
  added:      { label: "Added",      cls: "border-emerald-200 text-emerald-700" },
  changed:    { label: "Changed",    cls: "border-blue-200 text-blue-600" },
  fixed:      { label: "Fixed",      cls: "border-foreground/15 text-muted-foreground" },
  deprecated: { label: "Deprecated", cls: "border-yellow-300 text-yellow-700" },
  breaking:   { label: "Breaking",   cls: "border-red-300 text-red-600" },
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
}

export default function ChangelogDocs() {
  return (
    <article className="font-mono">

      <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
        Reference · Changelog
      </p>
      <h1 className="text-4xl font-normal leading-tight text-foreground tracking-tight mb-6">
        Changelog
      </h1>
      <p className="text-base leading-loose text-muted-foreground max-w-2xl mb-16">
        A log of every API and SDK change worth knowing about. Backwards-compatible additions, behavioural changes, deprecations, and the rare breaking change.
      </p>

      <div className="space-y-12">
        {releases.map((r) => (
          <div key={r.version} className="border border-border p-8 lg:p-10">

            <div className="flex flex-wrap items-baseline gap-4 mb-8">
              <h2 className="text-2xl font-normal text-foreground tracking-tight">
                <span className="text-muted-foreground/40">v</span>{r.version}
              </h2>
              <span className="text-xs text-muted-foreground">{formatDate(r.date)}</span>
              {r.tag && (
                <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-1 border border-blue-200 text-blue-600 ml-auto">
                  {r.tag}
                </span>
              )}
            </div>

            <ul className="space-y-4">
              {r.changes.map((c, i) => {
                const style = typeStyles[c.type]
                return (
                  <li key={i} className="flex items-start gap-4">
                    <span className={`shrink-0 mt-0.5 font-mono text-[9px] uppercase tracking-widest px-1.5 py-0.5 border ${style.cls}`}>
                      {style.label}
                    </span>
                    <p className="text-sm text-muted-foreground leading-loose">{c.text}</p>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* ── Versioning policy ── */}
      <h2 id="policy" className="text-2xl font-normal text-foreground tracking-tight mt-24 mb-4 scroll-mt-24">
        Versioning policy
      </h2>
      <p className="text-sm leading-loose text-muted-foreground mb-4">
        We follow semantic versioning for the SDK and API surface:
      </p>
      <ul className="space-y-3 text-sm text-muted-foreground leading-loose mb-8">
        <li className="flex items-start gap-3">
          <span className="text-foreground shrink-0">›</span>
          <span><strong className="text-foreground">Major versions</strong> may include breaking changes. Communicated at least 90 days in advance.</span>
        </li>
        <li className="flex items-start gap-3">
          <span className="text-foreground shrink-0">›</span>
          <span><strong className="text-foreground">Minor versions</strong> add new functionality without breaking existing integrations.</span>
        </li>
        <li className="flex items-start gap-3">
          <span className="text-foreground shrink-0">›</span>
          <span><strong className="text-foreground">Patch versions</strong> are bug fixes and performance improvements only.</span>
        </li>
      </ul>

      <p className="text-sm leading-loose text-muted-foreground">
        Subscribe to release notes from the <Link href="/blog" className="text-foreground underline underline-offset-4">blog</Link> or follow <Link href="#" className="text-foreground underline underline-offset-4">@cosavu</Link> on X.
      </p>

      {/* ── Footer nav ── */}
      <div className="mt-20 pt-8 border-t border-border flex items-center justify-between text-xs">
        <Link href="/docs/rate-limits" className="text-foreground hover:underline underline-offset-4">
          ← Rate limits
        </Link>
        <Link href="/docs" className="text-foreground hover:underline underline-offset-4">
          Back to Quickstart →
        </Link>
      </div>

    </article>
  )
}
