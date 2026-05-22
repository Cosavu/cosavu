import Link from "next/link"
import { CodeBlock, CodeTabs } from "@/components/docs-code"

export default function DocsPage() {
  return (
    <article className="font-mono">

      {/* ── Breadcrumb + title ── */}
      <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
        Getting started · Quickstart
      </p>
      <h1 className="text-4xl font-normal leading-tight text-foreground tracking-tight mb-6">
        Quickstart
      </h1>
      <p className="text-base leading-loose text-muted-foreground max-w-2xl mb-12">
        Get from zero to your first optimised LLM call in under five minutes. This guide assumes you have a Node.js or Python environment and an API key from your <a href="https://console.cosavu.com" className="text-foreground underline underline-offset-4">Cosavu dashboard</a>.
      </p>

      {/* ── Step 1 ── */}
      <h2 id="api-key" className="text-2xl font-normal text-foreground tracking-tight mt-16 mb-4 scroll-mt-24">
        <span className="text-muted-foreground/50 mr-3">01</span>Get an API key
      </h2>
      <p className="text-sm leading-loose text-muted-foreground mb-6">
        Sign in to the <a href="https://console.cosavu.com" className="text-foreground underline underline-offset-4">dashboard</a>, create a new project, and copy the API key from the keys page. We recommend storing it in your environment as <code className="px-1.5 py-0.5 bg-foreground/5 border border-border text-foreground text-[12px]">COSAVU_API_KEY</code>.
      </p>

      <CodeBlock
        lang="bash"
        code={`# add to .env
COSAVU_API_KEY=cv_live_a1b2c3d4e5f6...`}
      />

      <div className="border-l-2 border-[#3EFFFC] bg-[#3EFFFC]/10 px-5 py-4 my-8">
        <p className="text-[10px] uppercase tracking-widest text-[#3EFFFC] mb-2">Note</p>
        <p className="text-xs text-foreground leading-relaxed">
          API keys start with <code className="px-1.5 py-0.5 bg-foreground/5 border border-border text-foreground text-[11px]">cv_live_</code> in production and <code className="px-1.5 py-0.5 bg-foreground/5 border border-border text-foreground text-[11px]">cv_test_</code> in test mode. Never commit either to source control.
        </p>
      </div>

      {/* ── Step 2 ── */}
      <h2 id="install" className="text-2xl font-normal text-foreground tracking-tight mt-16 mb-4 scroll-mt-24">
        <span className="text-muted-foreground/50 mr-3">02</span>Install the SDK
      </h2>
      <p className="text-sm leading-loose text-muted-foreground mb-6">
        Cosavu ships official SDKs for TypeScript and Python. They expose every endpoint as a typed function and handle retries, telemetry, and connection pooling for you.
      </p>

      <CodeTabs
        samples={[
          {
            lang: "bash",
            label: "npm",
            code: `$ npm install @cosavu/sdk`,
          },
          {
            lang: "bash",
            label: "yarn",
            code: `$ yarn add @cosavu/sdk`,
          },
          {
            lang: "bash",
            label: "pnpm",
            code: `$ pnpm add @cosavu/sdk`,
          },
          {
            lang: "bash",
            label: "pip",
            code: `$ pip install cosavu`,
          },
        ]}
      />

      {/* ── Step 3 ── */}
      <h2 id="first-call" className="text-2xl font-normal text-foreground tracking-tight mt-16 mb-4 scroll-mt-24">
        <span className="text-muted-foreground/50 mr-3">03</span>Make your first call
      </h2>
      <p className="text-sm leading-loose text-muted-foreground mb-6">
        The fastest way to feel ContextAPI is to optimise a bloated prompt. Drop this snippet into a file, set the environment variable, and run it.
      </p>

      <CodeTabs
        samples={[
          {
            lang: "ts",
            label: "TypeScript",
            code: `import { Cosavu } from "@cosavu/sdk"

const cosavu = new Cosavu({ apiKey: process.env.COSAVU_API_KEY })

const result = await cosavu.context.optimize({
  prompt: "Could you please kindly explain in great detail what RAG is and how it works step by step if that makes sense at all",
  budget: 512,
})

console.log(result.optimizedPrompt)
console.log(\`Saved \${result.tokensSaved} tokens (\${(result.compressionPct * 100).toFixed(0)}%)\`)`,
          },
          {
            lang: "py",
            label: "Python",
            code: `from cosavu import Cosavu
import os

cosavu = Cosavu(api_key=os.environ["COSAVU_API_KEY"])

result = cosavu.context.optimize(
    prompt="Could you please kindly explain in great detail what RAG is and how it works step by step if that makes sense at all",
    budget=512,
)

print(result.optimized_prompt)
print(f"Saved {result.tokens_saved} tokens ({result.compression_pct * 100:.0f}%)")`,
          },
        ]}
      />

      <p className="text-sm leading-loose text-muted-foreground mb-6">
        You should see something like this in your terminal:
      </p>

      <CodeBlock
        lang="bash"
        code={`$ npx ts-node quickstart.ts
"Explain RAG pipeline. Step by step."
Saved 493 tokens (58%)`}
      />

      {/* ── Step 4 ── */}
      <h2 id="response" className="text-2xl font-normal text-foreground tracking-tight mt-16 mb-4 scroll-mt-24">
        <span className="text-muted-foreground/50 mr-3">04</span>Understand the response
      </h2>
      <p className="text-sm leading-loose text-muted-foreground mb-6">
        Every <code className="px-1.5 py-0.5 bg-foreground/5 border border-border text-foreground text-[12px]">optimize</code> call returns a structured payload. The shape is identical across SDKs:
      </p>

      <CodeBlock
        lang="json"
        code={`{
  "optimizedPrompt": "Explain RAG pipeline. Step by step.",
  "originalTokens": 847,
  "outputTokens": 354,
  "tokensSaved": 493,
  "compressionPct": 0.582,
  "latencyMs": 14,
  "ir": {
    "blocks": [
      { "blockType": "IDENTITY", "tokens": 12 },
      { "blockType": "INSTRUCTION", "tokens": 18 }
    ]
  }
}`}
      />

      <h3 id="fields" className="text-base font-semibold text-foreground tracking-tight mt-12 mb-4">
        Response fields
      </h3>

      <div className="border border-border my-6 overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border bg-foreground/3">
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Field</th>
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Type</th>
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Description</th>
            </tr>
          </thead>
          <tbody>
            {[
              { f: "optimizedPrompt", t: "string", d: "The compressed prompt ready to send to your LLM." },
              { f: "originalTokens", t: "number", d: "Token count of the input prompt." },
              { f: "outputTokens", t: "number", d: "Token count after optimisation." },
              { f: "tokensSaved", t: "number", d: "Difference between input and output tokens." },
              { f: "compressionPct", t: "number", d: "Fraction of tokens removed (0 to 1)." },
              { f: "latencyMs", t: "number", d: "End-to-end optimisation time in milliseconds." },
              { f: "ir", t: "PromptIR", d: "Typed block structure detected during parsing." },
            ].map((row, i, arr) => (
              <tr key={row.f} className={i !== arr.length - 1 ? "border-b border-border" : ""}>
                <td className="px-5 py-3 font-mono text-foreground"><code className="text-[11px]">{row.f}</code></td>
                <td className="px-5 py-3 font-mono text-muted-foreground">{row.t}</td>
                <td className="px-5 py-3 font-mono text-muted-foreground leading-relaxed">{row.d}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── Next steps ── */}
      <h2 id="next" className="text-2xl font-normal text-foreground tracking-tight mt-20 mb-4 scroll-mt-24">
        Next steps
      </h2>
      <p className="text-sm leading-loose text-muted-foreground mb-8">
        You&apos;ve seen ContextAPI. Here&apos;s where to go from here:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-8">
        {[
          { title: "ContextAPI reference", desc: "Full endpoint reference, parameters, and SDK methods.", href: "/docs/contextapi" },
          { title: "DataAPI overview", desc: "Add grounded retrieval — three tiers, one endpoint.", href: "/docs/dataapi" },
          { title: "Authentication", desc: "API keys, scopes, and security best practices.", href: "/docs/authentication" },
          { title: "Errors & rate limits", desc: "Status codes, error shapes, and quota handling.", href: "/docs/errors" },
        ].map((c) => (
          <Link
            key={c.title}
            href={c.href}
            className="group border border-border p-6 hover:bg-foreground/3 transition-colors duration-150"
          >
            <p className="text-sm font-semibold text-foreground">{c.title}</p>
            <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{c.desc}</p>
            <p className="text-[11px] text-muted-foreground group-hover:text-foreground transition-colors mt-4">Read →</p>
          </Link>
        ))}
      </div>

      {/* ── Footer nav ── */}
      <div className="mt-20 pt-8 border-t border-border flex items-center justify-between text-xs">
        <span className="text-muted-foreground">Last updated: April 22, 2026</span>
        <Link href="/docs/installation" className="text-foreground hover:underline underline-offset-4">
          Installation →
        </Link>
      </div>

    </article>
  )
}
