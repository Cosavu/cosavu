import Link from "next/link"
import { CodeBlock, CodeTabs } from "@/components/docs-code"

export default function InstallationDocs() {
  return (
    <article className="font-mono">

      <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
        Getting started · Installation
      </p>
      <h1 className="text-4xl font-normal leading-tight text-foreground tracking-tight mb-6">
        Installation
      </h1>
      <p className="text-base leading-loose text-muted-foreground max-w-2xl mb-16">
        Install the Cosavu SDK in your project. Official SDKs are available for TypeScript and Python. Both are typed end-to-end and handle retries, telemetry, and connection pooling automatically.
      </p>

      {/* ── TypeScript ── */}
      <h2 id="typescript" className="text-2xl font-normal text-foreground tracking-tight mt-12 mb-4 scroll-mt-24">
        TypeScript / JavaScript
      </h2>
      <p className="text-sm leading-loose text-muted-foreground mb-6">
        The TypeScript SDK ships with full type definitions. It works in Node.js 18+, Bun, Deno, Cloudflare Workers, and Vercel Edge Runtime.
      </p>

      <CodeTabs
        samples={[
          { lang: "bash", label: "npm", code: `$ npm install @cosavu/sdk` },
          { lang: "bash", label: "yarn", code: `$ yarn add @cosavu/sdk` },
          { lang: "bash", label: "pnpm", code: `$ pnpm add @cosavu/sdk` },
          { lang: "bash", label: "bun", code: `$ bun add @cosavu/sdk` },
        ]}
      />

      <h3 className="text-base font-semibold text-foreground tracking-tight mt-10 mb-4">
        Verify installation
      </h3>
      <CodeBlock
        lang="ts"
        code={`import { Cosavu } from "@cosavu/sdk"

const cosavu = new Cosavu({ apiKey: process.env.COSAVU_API_KEY })
const health = await cosavu.health()
console.log(health.status) // "ok"`}
      />

      <h3 className="text-base font-semibold text-foreground tracking-tight mt-10 mb-4">
        Runtime compatibility
      </h3>
      <div className="border border-border my-6 overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border bg-foreground/3">
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Runtime</th>
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Minimum version</th>
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Notes</th>
            </tr>
          </thead>
          <tbody>
            {[
              { r: "Node.js", v: "18.0", n: "Native fetch required." },
              { r: "Bun", v: "1.0", n: "Full support including streaming." },
              { r: "Deno", v: "1.40", n: "Use npm:@cosavu/sdk specifier." },
              { r: "Cloudflare Workers", v: "—", n: "Edge runtime supported." },
              { r: "Vercel Edge", v: "—", n: "Edge runtime supported." },
              { r: "Browsers", v: "—", n: "Use a server proxy. Don't expose keys client-side." },
            ].map((row, i, arr) => (
              <tr key={row.r} className={i !== arr.length - 1 ? "border-b border-border" : ""}>
                <td className="px-5 py-3 font-mono text-foreground">{row.r}</td>
                <td className="px-5 py-3 font-mono text-muted-foreground">{row.v}</td>
                <td className="px-5 py-3 font-mono text-muted-foreground leading-relaxed">{row.n}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── Python ── */}
      <h2 id="python" className="text-2xl font-normal text-foreground tracking-tight mt-20 mb-4 scroll-mt-24">
        Python
      </h2>
      <p className="text-sm leading-loose text-muted-foreground mb-6">
        The Python SDK requires 3.9 or later. It uses <code className="px-1.5 py-0.5 bg-foreground/5 border border-border text-foreground text-[12px]">httpx</code> under the hood and supports both sync and async modes.
      </p>

      <CodeTabs
        samples={[
          { lang: "bash", label: "pip", code: `$ pip install cosavu` },
          { lang: "bash", label: "poetry", code: `$ poetry add cosavu` },
          { lang: "bash", label: "uv", code: `$ uv add cosavu` },
          { lang: "bash", label: "pipenv", code: `$ pipenv install cosavu` },
        ]}
      />

      <h3 className="text-base font-semibold text-foreground tracking-tight mt-10 mb-4">
        Verify installation
      </h3>
      <CodeBlock
        lang="py"
        code={`from cosavu import Cosavu
import os

cosavu = Cosavu(api_key=os.environ["COSAVU_API_KEY"])
health = cosavu.health()
print(health.status)  # "ok"`}
      />

      <h3 className="text-base font-semibold text-foreground tracking-tight mt-10 mb-4">
        Async client
      </h3>
      <p className="text-sm leading-loose text-muted-foreground mb-6">
        Every endpoint has an async equivalent. Import <code className="px-1.5 py-0.5 bg-foreground/5 border border-border text-foreground text-[12px]">AsyncCosavu</code> and await calls:
      </p>
      <CodeBlock
        lang="py"
        code={`from cosavu import AsyncCosavu
import asyncio

async def main():
    cosavu = AsyncCosavu(api_key=os.environ["COSAVU_API_KEY"])
    result = await cosavu.context.optimize(prompt="...")
    print(result.optimized_prompt)

asyncio.run(main())`}
      />

      {/* ── Configuration ── */}
      <h2 id="config" className="text-2xl font-normal text-foreground tracking-tight mt-20 mb-4 scroll-mt-24">
        Client configuration
      </h2>
      <p className="text-sm leading-loose text-muted-foreground mb-6">
        Pass options to the constructor to customise the SDK&apos;s behaviour:
      </p>

      <CodeTabs
        samples={[
          {
            lang: "ts",
            label: "TypeScript",
            code: `const cosavu = new Cosavu({
  apiKey: process.env.COSAVU_API_KEY,
  baseUrl: "https://api.cosavu.com",  // override for self-hosted
  timeout: 30_000,                     // ms, default 60s
  maxRetries: 3,                       // default 2
  defaultHeaders: { "x-org": "acme" }, // custom headers
})`,
          },
          {
            lang: "py",
            label: "Python",
            code: `cosavu = Cosavu(
    api_key=os.environ["COSAVU_API_KEY"],
    base_url="https://api.cosavu.com",  # override for self-hosted
    timeout=30.0,                        # seconds, default 60
    max_retries=3,                       # default 2
    default_headers={"x-org": "acme"},   # custom headers
)`,
          },
        ]}
      />

      <div className="border-l-2 border-[#3EFFFC] bg-[#3EFFFC]/10 px-5 py-4 my-12">
        <p className="text-[10px] uppercase tracking-widest text-[#3EFFFC] mb-2">Self-hosted deployments</p>
        <p className="text-xs text-foreground leading-relaxed">
          If you&apos;re running Cosavu in your own VPC or on-prem, set <code className="px-1.5 py-0.5 bg-foreground/5 border border-border text-foreground text-[11px]">baseUrl</code> to your private endpoint. The SDK is identical otherwise.
        </p>
      </div>

      {/* ── Footer nav ── */}
      <div className="mt-20 pt-8 border-t border-border flex items-center justify-between text-xs">
        <Link href="/docs" className="text-foreground hover:underline underline-offset-4">
          ← Quickstart
        </Link>
        <Link href="/docs/authentication" className="text-foreground hover:underline underline-offset-4">
          Authentication →
        </Link>
      </div>

    </article>
  )
}
