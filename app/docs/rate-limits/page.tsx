import Link from "next/link"
import { CodeBlock } from "@/components/docs-code"

export default function RateLimitsDocs() {
  return (
    <article className="font-mono">

      <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
        Reference · Rate limits
      </p>
      <h1 className="text-4xl font-normal leading-tight text-foreground tracking-tight mb-6">
        Rate limits
      </h1>
      <p className="text-base leading-loose text-muted-foreground max-w-2xl mb-16">
        Cosavu applies per-key rate limits to protect platform stability. Limits are returned on every response so you can adjust your client behaviour in real time.
      </p>

      {/* ── Limits by tier ── */}
      <h2 id="limits" className="text-2xl font-normal text-foreground tracking-tight mt-12 mb-4 scroll-mt-24">
        Limits by plan
      </h2>
      <p className="text-sm leading-loose text-muted-foreground mb-6">
        Default limits per API key. Concurrency limits apply per endpoint, not globally:
      </p>

      <div className="border border-border my-6 overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border bg-foreground/3">
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Plan</th>
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Requests / min</th>
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Concurrent</th>
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Tokens / day</th>
            </tr>
          </thead>
          <tbody>
            {[
              { p: "Test", r: "60", c: "5", t: "1M" },
              { p: "Free", r: "300", c: "10", t: "10M" },
              { p: "Pro", r: "3,000", c: "50", t: "1B" },
              { p: "Scale", r: "30,000", c: "500", t: "Unlimited" },
              { p: "Enterprise", r: "Custom", c: "Custom", t: "Custom" },
            ].map((row, i, arr) => (
              <tr key={row.p} className={i !== arr.length - 1 ? "border-b border-border" : ""}>
                <td className="px-5 py-3 font-mono text-foreground">{row.p}</td>
                <td className="px-5 py-3 font-mono text-muted-foreground tabular-nums">{row.r}</td>
                <td className="px-5 py-3 font-mono text-muted-foreground tabular-nums">{row.c}</td>
                <td className="px-5 py-3 font-mono text-muted-foreground tabular-nums">{row.t}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-sm leading-loose text-muted-foreground">
        Need higher limits? <Link href="/contact" className="text-foreground underline underline-offset-4">Get in touch</Link> — Enterprise contracts can raise any limit.
      </p>

      {/* ── Headers ── */}
      <h2 id="headers" className="text-2xl font-normal text-foreground tracking-tight mt-20 mb-4 scroll-mt-24">
        Rate-limit headers
      </h2>
      <p className="text-sm leading-loose text-muted-foreground mb-6">
        Every successful and rate-limited response includes the following headers:
      </p>

      <CodeBlock
        lang="bash"
        code={`X-RateLimit-Limit: 3000
X-RateLimit-Remaining: 2487
X-RateLimit-Reset: 1714843200
X-RateLimit-Window: 60
Retry-After: 12`}
      />

      <div className="border border-border my-6 overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border bg-foreground/3">
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Header</th>
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Description</th>
            </tr>
          </thead>
          <tbody>
            {[
              { h: "X-RateLimit-Limit", d: "Total requests allowed in the current window." },
              { h: "X-RateLimit-Remaining", d: "Requests remaining before you hit the limit." },
              { h: "X-RateLimit-Reset", d: "Unix timestamp when the window resets." },
              { h: "X-RateLimit-Window", d: "Length of the rate-limit window in seconds." },
              { h: "Retry-After", d: "Sent on 429 responses. Seconds to wait before retrying." },
            ].map((row, i, arr) => (
              <tr key={row.h} className={i !== arr.length - 1 ? "border-b border-border" : ""}>
                <td className="px-5 py-3 font-mono text-foreground"><code className="text-[11px]">{row.h}</code></td>
                <td className="px-5 py-3 font-mono text-muted-foreground leading-relaxed">{row.d}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── Handling 429s ── */}
      <h2 id="handling" className="text-2xl font-normal text-foreground tracking-tight mt-20 mb-4 scroll-mt-24">
        Handling 429 responses
      </h2>
      <p className="text-sm leading-loose text-muted-foreground mb-6">
        The SDK automatically respects <code className="px-1.5 py-0.5 bg-foreground/5 border border-border text-foreground text-[12px]">Retry-After</code> and retries with exponential backoff. If you&apos;re calling the API directly, follow the same pattern:
      </p>

      <CodeBlock
        lang="ts"
        code={`async function callWithBackoff(fn: () => Promise<Response>, max = 5) {
  for (let attempt = 0; attempt < max; attempt++) {
    const res = await fn()
    if (res.status !== 429) return res

    const retryAfter = Number(res.headers.get("Retry-After") ?? 1)
    const jitter = Math.random() * 0.3 * retryAfter
    await new Promise(r => setTimeout(r, (retryAfter + jitter) * 1000))
  }
  throw new Error("Exceeded max retries")
}`}
      />

      <div className="border-l-2 border-[#3EFFFC] bg-[#3EFFFC]/10 px-5 py-4 my-12">
        <p className="text-[10px] uppercase tracking-widest text-[#3EFFFC] mb-2">Best practice</p>
        <p className="text-xs text-foreground leading-relaxed">
          Watch <code className="px-1.5 py-0.5 bg-foreground/5 border border-border text-foreground text-[11px]">X-RateLimit-Remaining</code> on successful responses. Start slowing down preemptively at 20% remaining — don&apos;t wait for 429s.
        </p>
      </div>

      {/* ── Burst handling ── */}
      <h2 id="burst" className="text-2xl font-normal text-foreground tracking-tight mt-20 mb-4 scroll-mt-24">
        Burst windows
      </h2>
      <p className="text-sm leading-loose text-muted-foreground mb-6">
        Rate limits use a sliding window with burst tolerance. You can briefly exceed the per-minute rate as long as your trailing average stays under the limit. Typical burst headroom is 2× the steady-state limit for up to 10 seconds.
      </p>
      <p className="text-sm leading-loose text-muted-foreground">
        This means short spikes won&apos;t hit 429s, but sustained traffic above the limit will. Plan for the steady-state number, not the burst ceiling.
      </p>

      {/* ── Footer nav ── */}
      <div className="mt-20 pt-8 border-t border-border flex items-center justify-between text-xs">
        <Link href="/docs/errors" className="text-foreground hover:underline underline-offset-4">
          ← Errors
        </Link>
        <Link href="/docs/changelog" className="text-foreground hover:underline underline-offset-4">
          Changelog →
        </Link>
      </div>

    </article>
  )
}
