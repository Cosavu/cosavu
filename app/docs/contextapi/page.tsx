import Link from "next/link"
import { CodeBlock, CodeTabs } from "@/components/docs-code"

export default function ContextAPIDocs() {
  return (
    <article className="font-mono">

      <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
        ContextAPI · Reference
      </p>
      <h1 className="text-4xl font-normal leading-tight text-foreground tracking-tight mb-6">
        ContextAPI
      </h1>
      <p className="text-base leading-loose text-muted-foreground max-w-2xl mb-16">
        ContextAPI sits in front of any LLM and returns a token-efficient version of your prompt. Two endpoints — <code className="px-1.5 py-0.5 bg-foreground/5 border border-border text-foreground text-[14px]">optimize</code> and <code className="px-1.5 py-0.5 bg-foreground/5 border border-border text-foreground text-[14px]">parse</code> — cover most workflows.
      </p>

      {/* ── Base URL ── */}
      <h2 className="text-2xl font-normal text-foreground tracking-tight mt-12 mb-4">Base URL</h2>
      <p className="text-sm leading-loose text-muted-foreground mb-4">
        All ContextAPI requests use the following base URL:
      </p>
      <CodeBlock lang="bash" code={`https://api.cosavu.com/v1/context`} />

      {/* ── Optimize endpoint ── */}
      <h2 id="optimize" className="text-2xl font-normal text-foreground tracking-tight mt-20 mb-4 scroll-mt-24">
        Optimize
      </h2>
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-1 border border-[#3EFFFC]/30 text-[#3EFFFC]">POST</span>
        <code className="text-sm text-foreground">/v1/context/optimize</code>
      </div>
      <p className="text-sm leading-loose text-muted-foreground mb-8">
        Compress a prompt before sending to your LLM. Returns the optimised prompt along with token savings and the parsed PromptIR.
      </p>

      <h3 className="text-base font-semibold text-foreground tracking-tight mt-10 mb-4">Request body</h3>
      <div className="border border-border my-6 overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border bg-foreground/3">
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Param</th>
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Type</th>
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Description</th>
            </tr>
          </thead>
          <tbody>
            {[
              { f: "prompt", t: "string", d: "The raw prompt to optimise. Required." },
              { f: "budget", t: "number", d: "Maximum tokens to return. Optional, defaults to no limit." },
              { f: "preservePII", t: "boolean", d: "Skip the PII scrubbing pass. Defaults to false." },
              { f: "mode", t: "'auto' | 'aggressive' | 'light'", d: "Override the STAN-1-Mini policy. Defaults to 'auto'." },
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

      <h3 className="text-base font-semibold text-foreground tracking-tight mt-10 mb-4">Example</h3>
      <CodeTabs
        samples={[
          {
            lang: "ts",
            label: "TypeScript",
            code: `const result = await cosavu.context.optimize({
  prompt: "Could you please kindly explain RAG in detail",
  budget: 512,
  mode: "auto",
})

console.log(result.optimizedPrompt)
console.log(result.tokensSaved)`,
          },
          {
            lang: "py",
            label: "Python",
            code: `result = cosavu.context.optimize(
    prompt="Could you please kindly explain RAG in detail",
    budget=512,
    mode="auto",
)

print(result.optimized_prompt)
print(result.tokens_saved)`,
          },
          {
            lang: "bash",
            label: "cURL",
            code: `$ curl https://api.cosavu.com/v1/context/optimize \\
  -H "Authorization: Bearer $COSAVU_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "prompt": "Could you please kindly explain RAG in detail",
    "budget": 512
  }'`,
          },
        ]}
      />

      <h3 className="text-base font-semibold text-foreground tracking-tight mt-10 mb-4">Response</h3>
      <CodeBlock
        lang="json"
        code={`{
  "optimizedPrompt": "Explain RAG in detail.",
  "originalTokens": 84,
  "outputTokens": 32,
  "tokensSaved": 52,
  "compressionPct": 0.619,
  "latencyMs": 12,
  "ir": {
    "blocks": [
      { "blockType": "INSTRUCTION", "tokens": 32, "isCompressed": true }
    ],
    "messinessScore": 0.61
  }
}`}
      />

      {/* ── Parse endpoint ── */}
      <h2 id="parse" className="text-2xl font-normal text-foreground tracking-tight mt-20 mb-4 scroll-mt-24">
        Parse
      </h2>
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-1 border border-[#3EFFFC]/30 text-[#3EFFFC]">POST</span>
        <code className="text-sm text-foreground">/v1/context/parse</code>
      </div>
      <p className="text-sm leading-loose text-muted-foreground mb-8">
        Parse a prompt into its typed PromptIR blocks without optimising. Useful when you want to inspect prompt structure or build custom optimisation logic on top.
      </p>

      <h3 className="text-base font-semibold text-foreground tracking-tight mt-10 mb-4">Example</h3>
      <CodeTabs
        samples={[
          {
            lang: "ts",
            label: "TypeScript",
            code: `const ir = await cosavu.context.parse({
  prompt: "You are an expert. Given these docs, answer concisely.",
})

for (const block of ir.blocks) {
  console.log(block.blockType, block.tokens)
}`,
          },
          {
            lang: "py",
            label: "Python",
            code: `ir = cosavu.context.parse(
    prompt="You are an expert. Given these docs, answer concisely.",
)

for block in ir.blocks:
    print(block.block_type, block.tokens)`,
          },
        ]}
      />

      <h3 className="text-base font-semibold text-foreground tracking-tight mt-10 mb-4">Block types</h3>
      <div className="border border-border my-6 overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border bg-foreground/3">
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Type</th>
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Description</th>
            </tr>
          </thead>
          <tbody>
            {[
              { t: "IDENTITY", d: "Persona or role assignment for the model." },
              { t: "INSTRUCTION", d: "What the model should do." },
              { t: "CONTEXT", d: "Background information or retrieved documents." },
              { t: "CONSTRAINT", d: "Output format, length, or behavioural rules." },
              { t: "EXAMPLE", d: "Few-shot examples." },
              { t: "OUTPUT_FORMAT", d: "Schema or template for the response." },
            ].map((row, i, arr) => (
              <tr key={row.t} className={i !== arr.length - 1 ? "border-b border-border" : ""}>
                <td className="px-5 py-3 font-mono text-foreground"><code className="text-[11px]">{row.t}</code></td>
                <td className="px-5 py-3 font-mono text-muted-foreground leading-relaxed">{row.d}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── Errors callout ── */}
      <div className="border-l-2 border-[#3EFFFC] bg-[#3EFFFC]/10 px-5 py-4 my-12">
        <p className="text-[10px] uppercase tracking-widest text-[#3EFFFC] mb-2">See also</p>
        <p className="text-xs text-foreground leading-relaxed">
          For error response shapes, status codes, and retry logic, see <Link href="/docs/errors" className="text-foreground underline underline-offset-4">Errors</Link>.
        </p>
      </div>

      {/* ── Footer nav ── */}
      <div className="mt-20 pt-8 border-t border-border flex items-center justify-between text-xs">
        <Link href="/docs/authentication" className="text-foreground hover:underline underline-offset-4">
          ← Authentication
        </Link>
        <Link href="/docs/dataapi" className="text-foreground hover:underline underline-offset-4">
          DataAPI →
        </Link>
      </div>

    </article>
  )
}
