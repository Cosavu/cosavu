import Link from "next/link"
import { CodeBlock, CodeTabs } from "@/components/docs-code"

export default function AuthenticationDocs() {
  return (
    <article className="font-mono">

      <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
        Getting started · Authentication
      </p>
      <h1 className="text-4xl font-normal leading-tight text-foreground tracking-tight mb-6">
        Authentication
      </h1>
      <p className="text-base leading-loose text-muted-foreground max-w-2xl mb-16">
        Every request to the Cosavu API requires an API key. Keys identify your project, scope your access, and meter your usage. They&apos;re managed entirely from the dashboard.
      </p>

      {/* ── Getting a key ── */}
      <h2 id="getting-keys" className="text-2xl font-normal text-foreground tracking-tight mt-12 mb-4 scroll-mt-24">
        Getting an API key
      </h2>
      <p className="text-sm leading-loose text-muted-foreground mb-6">
        Sign in to the <a href="https://console.cosavu.com" className="text-foreground underline underline-offset-4">Cosavu dashboard</a>, open the <strong className="text-foreground">Keys</strong> tab inside your project, and click <strong className="text-foreground">Create new key</strong>. You&apos;ll see the full key value once — store it immediately.
      </p>

      <div className="border-l-2 border-yellow-600 bg-yellow-600/5 px-5 py-4 my-8">
        <p className="text-[10px] uppercase tracking-widest text-yellow-700 mb-2">Important</p>
        <p className="text-xs text-foreground leading-relaxed">
          API keys are shown in full <strong>only once</strong> at creation time. Save the value to a secrets manager immediately. If you lose it, you&apos;ll need to rotate the key and update your integrations.
        </p>
      </div>

      {/* ── Test vs live ── */}
      <h2 id="test-vs-live" className="text-2xl font-normal text-foreground tracking-tight mt-20 mb-4 scroll-mt-24">
        Test vs live keys
      </h2>
      <p className="text-sm leading-loose text-muted-foreground mb-6">
        Every project has two parallel environments. Test keys are free and rate-limited; live keys are billed and unmetered.
      </p>

      <div className="border border-border my-6 overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border bg-foreground/3">
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Prefix</th>
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Environment</th>
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Behaviour</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-border">
              <td className="px-5 py-3 font-mono text-foreground"><code className="text-[11px]">cv_test_</code></td>
              <td className="px-5 py-3 font-mono text-muted-foreground">Test mode</td>
              <td className="px-5 py-3 font-mono text-muted-foreground leading-relaxed">Free, rate-limited to 10 req/s. Results may be cached.</td>
            </tr>
            <tr>
              <td className="px-5 py-3 font-mono text-foreground"><code className="text-[11px]">cv_live_</code></td>
              <td className="px-5 py-3 font-mono text-muted-foreground">Production</td>
              <td className="px-5 py-3 font-mono text-muted-foreground leading-relaxed">Billed per usage. Full rate limits apply.</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* ── Using keys ── */}
      <h2 id="using-keys" className="text-2xl font-normal text-foreground tracking-tight mt-20 mb-4 scroll-mt-24">
        Using your key
      </h2>
      <p className="text-sm leading-loose text-muted-foreground mb-6">
        Store your key as an environment variable. Both SDKs pick it up automatically from <code className="px-1.5 py-0.5 bg-foreground/5 border border-border text-foreground text-[12px]">COSAVU_API_KEY</code>:
      </p>

      <CodeBlock
        lang="bash"
        code={`# .env
COSAVU_API_KEY=cv_live_a1b2c3d4e5f6...`}
      />

      <CodeTabs
        samples={[
          {
            lang: "ts",
            label: "TypeScript",
            code: `import { Cosavu } from "@cosavu/sdk"

// Reads COSAVU_API_KEY from process.env automatically
const cosavu = new Cosavu()

// Or pass explicitly
const cosavu2 = new Cosavu({ apiKey: "cv_live_..." })`,
          },
          {
            lang: "py",
            label: "Python",
            code: `from cosavu import Cosavu
import os

# Reads COSAVU_API_KEY from os.environ automatically
cosavu = Cosavu()

# Or pass explicitly
cosavu2 = Cosavu(api_key="cv_live_...")`,
          },
        ]}
      />

      <h3 className="text-base font-semibold text-foreground tracking-tight mt-10 mb-4">
        Direct HTTP requests
      </h3>
      <p className="text-sm leading-loose text-muted-foreground mb-6">
        If you&apos;re not using an SDK, send the key in the <code className="px-1.5 py-0.5 bg-foreground/5 border border-border text-foreground text-[12px]">Authorization</code> header as a Bearer token:
      </p>

      <CodeBlock
        lang="bash"
        code={`$ curl https://api.cosavu.com/v1/context/optimize \\
  -H "Authorization: Bearer $COSAVU_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"prompt": "Hello world"}'`}
      />

      {/* ── Scopes ── */}
      <h2 id="scopes" className="text-2xl font-normal text-foreground tracking-tight mt-20 mb-4 scroll-mt-24">
        Scopes
      </h2>
      <p className="text-sm leading-loose text-muted-foreground mb-6">
        Keys can be limited to specific products. Useful for backend services that only need one API:
      </p>

      <div className="border border-border my-6 overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border bg-foreground/3">
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Scope</th>
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Grants access to</th>
            </tr>
          </thead>
          <tbody>
            {[
              { s: "context:read", g: "ContextAPI parse and inspection endpoints." },
              { s: "context:write", g: "ContextAPI optimisation endpoints." },
              { s: "data:read", g: "DataAPI query endpoints." },
              { s: "data:write", g: "DataAPI ingest, delete, and admin endpoints." },
              { s: "agent:run", g: "VexaAgent execution." },
              { s: "*", g: "All scopes (default for new keys)." },
            ].map((row, i, arr) => (
              <tr key={row.s} className={i !== arr.length - 1 ? "border-b border-border" : ""}>
                <td className="px-5 py-3 font-mono text-foreground"><code className="text-[11px]">{row.s}</code></td>
                <td className="px-5 py-3 font-mono text-muted-foreground leading-relaxed">{row.g}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── Rotation ── */}
      <h2 id="rotation" className="text-2xl font-normal text-foreground tracking-tight mt-20 mb-4 scroll-mt-24">
        Rotating keys
      </h2>
      <p className="text-sm leading-loose text-muted-foreground mb-6">
        Rotate keys at any time from the dashboard. Both old and new keys remain valid for 24 hours by default, giving you a grace period to roll out the new key:
      </p>

      <ol className="space-y-3 text-sm text-muted-foreground leading-loose list-decimal pl-6 mb-8">
        <li>Create a new key in the dashboard.</li>
        <li>Update your secrets manager with the new value.</li>
        <li>Re-deploy services that consume the key.</li>
        <li>Confirm metrics show traffic on the new key.</li>
        <li>Revoke the old key.</li>
      </ol>

      {/* ── Best practices ── */}
      <h2 id="best-practices" className="text-2xl font-normal text-foreground tracking-tight mt-20 mb-4 scroll-mt-24">
        Security best practices
      </h2>
      <ul className="space-y-3 text-sm text-muted-foreground leading-loose mb-8">
        <li className="flex items-start gap-3">
          <span className="text-foreground shrink-0">›</span>
          Never commit keys to source control. Add <code className="px-1.5 py-0.5 bg-foreground/5 border border-border text-foreground text-[12px]">.env</code> to your <code className="px-1.5 py-0.5 bg-foreground/5 border border-border text-foreground text-[12px]">.gitignore</code>.
        </li>
        <li className="flex items-start gap-3">
          <span className="text-foreground shrink-0">›</span>
          Never expose keys client-side. Always proxy through your own backend.
        </li>
        <li className="flex items-start gap-3">
          <span className="text-foreground shrink-0">›</span>
          Create separate keys per environment (dev / staging / prod) so you can rotate independently.
        </li>
        <li className="flex items-start gap-3">
          <span className="text-foreground shrink-0">›</span>
          Use the narrowest scope a service needs. A read-only worker doesn&apos;t need write keys.
        </li>
        <li className="flex items-start gap-3">
          <span className="text-foreground shrink-0">›</span>
          Set a spend cap on every key. Configure it in the dashboard&apos;s billing settings.
        </li>
      </ul>

      {/* ── Footer nav ── */}
      <div className="mt-20 pt-8 border-t border-border flex items-center justify-between text-xs">
        <Link href="/docs/installation" className="text-foreground hover:underline underline-offset-4">
          ← Installation
        </Link>
        <Link href="/docs/contextapi" className="text-foreground hover:underline underline-offset-4">
          ContextAPI →
        </Link>
      </div>

    </article>
  )
}
