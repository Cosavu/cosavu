import Link from "next/link"
import { CodeBlock, CodeTabs } from "@/components/docs-code"

export default function DataAPIDocs() {
  return (
    <article className="font-mono">

      <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
        DataAPI · Reference
      </p>
      <h1 className="text-4xl font-normal leading-tight text-foreground tracking-tight mb-6">
        DataAPI
      </h1>
      <p className="text-base leading-loose text-muted-foreground max-w-2xl mb-16">
        DataAPI indexes your knowledge base and returns query-relevant context to your LLM. Three retrieval tiers — <code className="px-1.5 py-0.5 bg-foreground/5 border border-border text-foreground text-[14px]">car-0</code>, <code className="px-1.5 py-0.5 bg-foreground/5 border border-border text-foreground text-[14px]">car-1</code>, <code className="px-1.5 py-0.5 bg-foreground/5 border border-border text-foreground text-[14px]">car-1.5</code> — behind a single endpoint.
      </p>

      {/* ── Base URL ── */}
      <h2 className="text-2xl font-normal text-foreground tracking-tight mt-12 mb-4">Base URL</h2>
      <CodeBlock lang="bash" code={`https://api.cosavu.com/v1/data`} />

      {/* ── Tiers ── */}
      <h2 id="tiers" className="text-2xl font-normal text-foreground tracking-tight mt-20 mb-4 scroll-mt-24">
        Retrieval tiers
      </h2>
      <p className="text-sm leading-loose text-muted-foreground mb-6">
        Every query specifies a <code className="px-1.5 py-0.5 bg-foreground/5 border border-border text-foreground text-[12px]">system</code> parameter that determines how much processing DataAPI applies before returning context.
      </p>

      <div className="border border-border my-6 overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border bg-foreground/3">
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Tier</th>
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">What it does</th>
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Best for</th>
            </tr>
          </thead>
          <tbody>
            {[
              { t: "car-0", w: "Pure vector search over Cosavu Store.", b: "Notes, docs, unstructured text." },
              { t: "car-1", w: "Vector search + 7-signal Engram re-ranking.", b: "Production retrieval workloads." },
              { t: "car-1.5", w: "CAR-1 + dedup + STAN-guided distillation + answer synthesis.", b: "Question answering, agents." },
            ].map((row, i, arr) => (
              <tr key={row.t} className={i !== arr.length - 1 ? "border-b border-border" : ""}>
                <td className="px-5 py-3 font-mono text-foreground"><code className="text-[11px]">{row.t}</code></td>
                <td className="px-5 py-3 font-mono text-muted-foreground leading-relaxed">{row.w}</td>
                <td className="px-5 py-3 font-mono text-muted-foreground leading-relaxed">{row.b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── Query endpoint ── */}
      <h2 id="query" className="text-2xl font-normal text-foreground tracking-tight mt-20 mb-4 scroll-mt-24">
        Query
      </h2>
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-1 border border-[#3EFFFC]/30 text-[#3EFFFC]">POST</span>
        <code className="text-sm text-foreground">/v1/data/query</code>
      </div>
      <p className="text-sm leading-loose text-muted-foreground mb-8">
        Retrieve context relevant to a query from your tenant&apos;s knowledge base.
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
              { f: "query", t: "string", d: "Natural-language query. Required." },
              { f: "tenant", t: "string", d: "Tenant namespace to search. Required." },
              { f: "system", t: "'car-0' | 'car-1' | 'car-1.5'", d: "Retrieval tier. Defaults to 'car-1'." },
              { f: "topK", t: "number", d: "Maximum chunks to return. Defaults to 5." },
              { f: "contextBudget", t: "number", d: "Token budget for assembled context. Defaults to 1024." },
              { f: "filters", t: "Record<string, unknown>", d: "Metadata filters applied before ranking." },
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
            code: `const result = await cosavu.data.query({
  query: "How does context distillation work?",
  tenant: "my-org",
  system: "car-1.5",
  contextBudget: 512,
})

console.log(result.answer)
console.log(\`\${result.pipeline.candidates} candidates → \${result.pipeline.filtered} retained\`)`,
          },
          {
            lang: "py",
            label: "Python",
            code: `result = cosavu.data.query(
    query="How does context distillation work?",
    tenant="my-org",
    system="car-1.5",
    context_budget=512,
)

print(result.answer)
print(f"{result.pipeline.candidates} candidates → {result.pipeline.filtered} retained")`,
          },
          {
            lang: "bash",
            label: "cURL",
            code: `$ curl https://api.cosavu.com/v1/data/query \\
  -H "Authorization: Bearer $COSAVU_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "query": "How does context distillation work?",
    "tenant": "my-org",
    "system": "car-1.5"
  }'`,
          },
        ]}
      />

      <h3 className="text-base font-semibold text-foreground tracking-tight mt-10 mb-4">Response</h3>
      <CodeBlock
        lang="json"
        code={`{
  "query": "How does context distillation work?",
  "tenant": "my-org",
  "answer": "Context distillation resolves candidate evidence...",
  "finalContext": "DataAPI retrieval works in three tiers...",
  "chunks": [
    { "score": 0.94, "text": "...", "tokensEstimate": 120 }
  ],
  "pipeline": {
    "system": "car-1.5",
    "candidates": 248,
    "filtered": 3,
    "returned": 1,
    "totalMs": 188,
    "stanActive": true
  }
}`}
      />

      {/* ── Ingest endpoint ── */}
      <h2 id="ingest" className="text-2xl font-normal text-foreground tracking-tight mt-20 mb-4 scroll-mt-24">
        Ingest
      </h2>
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-1 border border-[#3EFFFC]/30 text-[#3EFFFC]">POST</span>
        <code className="text-sm text-foreground">/v1/data/ingest</code>
      </div>
      <p className="text-sm leading-loose text-muted-foreground mb-8">
        Add documents to a tenant&apos;s knowledge base. Free of charge — you only pay for storage and queries.
      </p>

      <h3 className="text-base font-semibold text-foreground tracking-tight mt-10 mb-4">Supported formats</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
        {["PDF", "DOCX", "Plain text", "Markdown", "Code", "CSV", "XLSX", "PPTX"].map((fmt) => (
          <div key={fmt} className="border border-border px-4 py-3 text-xs text-foreground text-center">{fmt}</div>
        ))}
      </div>

      <h3 className="text-base font-semibold text-foreground tracking-tight mt-10 mb-4">Example</h3>
      <CodeTabs
        samples={[
          {
            lang: "ts",
            label: "TypeScript",
            code: `import { readFile } from "node:fs/promises"

const file = await readFile("./architecture.pdf")

await cosavu.data.ingest({
  tenant: "my-org",
  files: [{ name: "architecture.pdf", content: file }],
})`,
          },
          {
            lang: "py",
            label: "Python",
            code: `with open("./architecture.pdf", "rb") as f:
    cosavu.data.ingest(
        tenant="my-org",
        files=[{"name": "architecture.pdf", "content": f.read()}],
    )`,
          },
        ]}
      />

      <div className="border-l-2 border-[#3EFFFC] bg-[#3EFFFC]/10 px-5 py-4 my-12">
        <p className="text-[10px] uppercase tracking-widest text-[#3EFFFC] mb-2">Tip</p>
        <p className="text-xs text-foreground leading-relaxed">
          Ingestion is async. The endpoint returns immediately with a job ID — use <code className="px-1.5 py-0.5 bg-foreground/5 border border-border text-foreground text-[11px]">cosavu.data.jobs.get(id)</code> to poll status, or subscribe to webhooks for completion events.
        </p>
      </div>

      {/* ── Footer nav ── */}
      <div className="mt-20 pt-8 border-t border-border flex items-center justify-between text-xs">
        <Link href="/docs/contextapi" className="text-foreground hover:underline underline-offset-4">
          ← ContextAPI
        </Link>
        <Link href="/docs/vexaagent" className="text-foreground hover:underline underline-offset-4">
          VexaAgent →
        </Link>
      </div>

    </article>
  )
}
