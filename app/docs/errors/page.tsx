import Link from "next/link"
import { CodeBlock, CodeTabs } from "@/components/docs-code"

export default function ErrorsDocs() {
  return (
    <article className="font-mono">

      <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
        Reference · Errors
      </p>
      <h1 className="text-4xl font-normal leading-tight text-foreground tracking-tight mb-6">
        Errors
      </h1>
      <p className="text-base leading-loose text-muted-foreground max-w-2xl mb-16">
        Cosavu uses conventional HTTP response codes and returns a consistent JSON error shape for every failure. Both SDKs raise typed exception classes you can catch directly.
      </p>

      {/* ── Error shape ── */}
      <h2 id="shape" className="text-2xl font-normal text-foreground tracking-tight mt-12 mb-4 scroll-mt-24">
        Error response shape
      </h2>
      <p className="text-sm leading-loose text-muted-foreground mb-6">
        Every error response is JSON with a top-level <code className="px-1.5 py-0.5 bg-foreground/5 border border-border text-foreground text-[12px]">error</code> object:
      </p>

      <CodeBlock
        lang="json"
        code={`{
  "error": {
    "type": "invalid_request_error",
    "code": "missing_parameter",
    "message": "Required parameter 'prompt' was not provided.",
    "param": "prompt",
    "requestId": "req_a1b2c3d4e5"
  }
}`}
      />

      <h3 className="text-base font-semibold text-foreground tracking-tight mt-10 mb-4">Fields</h3>
      <div className="border border-border my-6 overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border bg-foreground/3">
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Field</th>
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Description</th>
            </tr>
          </thead>
          <tbody>
            {[
              { f: "type", d: "Broad category — invalid_request_error, authentication_error, rate_limit_error, api_error." },
              { f: "code", d: "Machine-readable code for the specific failure. Stable across versions." },
              { f: "message", d: "Human-readable description. Don't depend on the exact wording." },
              { f: "param", d: "Optional. The parameter that caused the error, if applicable." },
              { f: "requestId", d: "Always present. Include this when contacting support." },
            ].map((row, i, arr) => (
              <tr key={row.f} className={i !== arr.length - 1 ? "border-b border-border" : ""}>
                <td className="px-5 py-3 font-mono text-foreground"><code className="text-[11px]">{row.f}</code></td>
                <td className="px-5 py-3 font-mono text-muted-foreground leading-relaxed">{row.d}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── Status codes ── */}
      <h2 id="status" className="text-2xl font-normal text-foreground tracking-tight mt-20 mb-4 scroll-mt-24">
        Status codes
      </h2>
      <div className="border border-border my-6 overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border bg-foreground/3">
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Status</th>
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Type</th>
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Meaning</th>
            </tr>
          </thead>
          <tbody>
            {[
              { s: "200", t: "—", m: "Request succeeded." },
              { s: "400", t: "invalid_request_error", m: "Missing or invalid parameters." },
              { s: "401", t: "authentication_error", m: "Missing or invalid API key." },
              { s: "403", t: "permission_error", m: "Key lacks the scope needed for this endpoint." },
              { s: "404", t: "not_found_error", m: "Resource doesn't exist or isn't visible to this tenant." },
              { s: "409", t: "conflict_error", m: "Request conflicts with current resource state." },
              { s: "422", t: "validation_error", m: "Parameters passed type checks but failed business rules." },
              { s: "429", t: "rate_limit_error", m: "Quota exceeded. See Retry-After header." },
              { s: "500", t: "api_error", m: "Server error. Retry with backoff." },
              { s: "503", t: "service_unavailable", m: "Temporary outage. Retry with backoff." },
            ].map((row, i, arr) => (
              <tr key={row.s} className={i !== arr.length - 1 ? "border-b border-border" : ""}>
                <td className="px-5 py-3 font-mono text-foreground tabular-nums">{row.s}</td>
                <td className="px-5 py-3 font-mono text-muted-foreground"><code className="text-[11px]">{row.t}</code></td>
                <td className="px-5 py-3 font-mono text-muted-foreground leading-relaxed">{row.m}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── Handling errors ── */}
      <h2 id="handling" className="text-2xl font-normal text-foreground tracking-tight mt-20 mb-4 scroll-mt-24">
        Handling errors in code
      </h2>
      <p className="text-sm leading-loose text-muted-foreground mb-6">
        Both SDKs raise typed exception classes. Catch them by base class for broad handling, or by specific class for targeted recovery:
      </p>

      <CodeTabs
        samples={[
          {
            lang: "ts",
            label: "TypeScript",
            code: `import {
  Cosavu,
  CosavuError,
  RateLimitError,
  AuthenticationError,
} from "@cosavu/sdk"

const cosavu = new Cosavu()

try {
  const result = await cosavu.context.optimize({ prompt: "..." })
} catch (e) {
  if (e instanceof RateLimitError) {
    console.log("Slow down. Retry after:", e.retryAfter)
  } else if (e instanceof AuthenticationError) {
    console.log("Key is bad or missing.")
  } else if (e instanceof CosavuError) {
    console.log(e.code, e.message, e.requestId)
  } else {
    throw e
  }
}`,
          },
          {
            lang: "py",
            label: "Python",
            code: `from cosavu import (
    Cosavu,
    CosavuError,
    RateLimitError,
    AuthenticationError,
)

cosavu = Cosavu()

try:
    result = cosavu.context.optimize(prompt="...")
except RateLimitError as e:
    print(f"Slow down. Retry after: {e.retry_after}")
except AuthenticationError:
    print("Key is bad or missing.")
except CosavuError as e:
    print(e.code, e.message, e.request_id)`,
          },
        ]}
      />

      {/* ── Retry strategy ── */}
      <h2 id="retries" className="text-2xl font-normal text-foreground tracking-tight mt-20 mb-4 scroll-mt-24">
        Retry strategy
      </h2>
      <p className="text-sm leading-loose text-muted-foreground mb-6">
        The SDK automatically retries idempotent requests on <code className="px-1.5 py-0.5 bg-foreground/5 border border-border text-foreground text-[12px]">5xx</code> and <code className="px-1.5 py-0.5 bg-foreground/5 border border-border text-foreground text-[12px]">429</code> responses using exponential backoff with jitter. Default: 2 retries, 250ms initial delay, capped at 8 seconds.
      </p>

      <p className="text-sm leading-loose text-muted-foreground mb-6">
        Configure retry behaviour at the client level:
      </p>

      <CodeBlock
        lang="ts"
        code={`const cosavu = new Cosavu({
  maxRetries: 5,           // default 2
  retryInitialDelay: 500,  // ms, default 250
  retryMaxDelay: 16_000,   // ms, default 8000
})`}
      />

      <div className="border-l-2 border-[#3EFFFC] bg-[#3EFFFC]/10 px-5 py-4 my-12">
        <p className="text-[10px] uppercase tracking-widest text-[#3EFFFC] mb-2">Idempotency</p>
        <p className="text-xs text-foreground leading-relaxed">
          Pass an <code className="px-1.5 py-0.5 bg-foreground/5 border border-border text-foreground text-[11px]">Idempotency-Key</code> header to safely retry any request. The SDK adds one automatically for write endpoints. Keys are valid for 24 hours.
        </p>
      </div>

      {/* ── Common errors ── */}
      <h2 id="common" className="text-2xl font-normal text-foreground tracking-tight mt-20 mb-4 scroll-mt-24">
        Common error codes
      </h2>
      <div className="border border-border my-6 overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border bg-foreground/3">
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Code</th>
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">What to do</th>
            </tr>
          </thead>
          <tbody>
            {[
              { c: "missing_parameter", d: "Add the missing field listed in error.param." },
              { c: "invalid_api_key", d: "Check that COSAVU_API_KEY is set and starts with cv_." },
              { c: "scope_insufficient", d: "Generate a new key with the required scope." },
              { c: "tenant_not_found", d: "Confirm the tenant exists in this project." },
              { c: "rate_limit_exceeded", d: "Honour the Retry-After header. Consider a higher tier." },
              { c: "context_too_large", d: "Reduce input size or split into multiple requests." },
              { c: "budget_exceeded", d: "Increase budget parameter or upgrade plan." },
              { c: "internal_error", d: "Retry with backoff. Contact support with requestId if persistent." },
            ].map((row, i, arr) => (
              <tr key={row.c} className={i !== arr.length - 1 ? "border-b border-border" : ""}>
                <td className="px-5 py-3 font-mono text-foreground"><code className="text-[11px]">{row.c}</code></td>
                <td className="px-5 py-3 font-mono text-muted-foreground leading-relaxed">{row.d}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── Footer nav ── */}
      <div className="mt-20 pt-8 border-t border-border flex items-center justify-between text-xs">
        <Link href="/docs/vexaagent" className="text-foreground hover:underline underline-offset-4">
          ← VexaAgent
        </Link>
        <Link href="/docs/rate-limits" className="text-foreground hover:underline underline-offset-4">
          Rate limits →
        </Link>
      </div>

    </article>
  )
}
