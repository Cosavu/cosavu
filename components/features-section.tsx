"use client"

import { useState } from "react"

type Lang = "ts" | "py"

type Feature = {
  title: string
  subtitle: string
  product: "ContextAPI" | "DataAPI"
  ts: string
  py: string
  terminal: string
}

// ─── Code snippets ─────────────────────────────────────────────────────────────

const features: Feature[] = [
  {
    title: "Token compression",
    subtitle: "STAN-1-Mini RL compression engine",
    product: "ContextAPI",
    ts: `import { Cosavu } from "@cosavu/sdk"

const cosavu = new Cosavu({ apiKey: process.env.COSAVU_API_KEY })

// Compress any prompt before sending to your LLM
const result = await cosavu.context.optimize({
  prompt: "Could you please kindly explain in great detail what RAG is...",
  budget: 512,
})

console.log(result.optimizedPrompt)
// "Explain RAG pipeline. Step by step."
console.log(result.tokensSaved)     // 493
console.log(result.compressionPct)  // 0.58`,
    py: `from cosavu import Cosavu
import os

cosavu = Cosavu(api_key=os.environ["COSAVU_API_KEY"])

# Compress any prompt before sending to your LLM
result = cosavu.context.optimize(
    prompt="Could you please kindly explain in great detail what RAG is...",
    budget=512,
)

print(result.optimized_prompt)
# "Explain RAG pipeline. Step by step."
print(result.tokens_saved)     # 493
print(result.compression_pct)  # 0.58`,
    terminal: `$ npx ts-node optimize.ts
Connecting to api.cosavu.com...
✓ Connected

STAN-1-Mini analysing prompt...
  MESSINESS SCORE:    0.71
  COMPRESSION TARGET: 58%
  PRIORITY:           cosavu-small

Optimising 847 tokens...
  ✓ Instruction block rewritten
  ✓ PII check passed
  ✓ Token budget enforced

INPUT:   847 tokens
OUTPUT:  354 tokens
SAVED:   493 tokens (58.2%)
LATENCY: 14ms`,
  },
  {
    title: "Prompt parsing",
    subtitle: "Typed PromptIR block structure",
    product: "ContextAPI",
    ts: `import { Cosavu } from "@cosavu/sdk"

const cosavu = new Cosavu({ apiKey: process.env.COSAVU_API_KEY })

// Parse a prompt into its typed PromptIR blocks
const ir = await cosavu.context.parse({
  prompt: "You are an expert. Given the following docs, answer concisely.",
})

for (const block of ir.blocks) {
  console.log(block.blockType, block.tokens, block.isCompressed)
}
// IDENTITY      12 tokens  false
// CONTEXT       89 tokens  true
// INSTRUCTION   18 tokens  false`,
    py: `from cosavu import Cosavu
import os

cosavu = Cosavu(api_key=os.environ["COSAVU_API_KEY"])

# Parse a prompt into its typed PromptIR blocks
ir = cosavu.context.parse(
    prompt="You are an expert. Given the following docs, answer concisely.",
)

for block in ir.blocks:
    print(block.block_type, block.tokens, block.is_compressed)
# IDENTITY      12 tokens  False
# CONTEXT       89 tokens  True
# INSTRUCTION   18 tokens  False`,
    terminal: `$ npx ts-node parse.ts
Connecting to api.cosavu.com...
✓ Connected

Parsing prompt into PromptIR blocks...

BLOCK ANALYSIS:
  [IDENTITY   ]  12 tokens   → keep
  [CONTEXT    ]  89 tokens   → compress (score: 0.71)
  [INSTRUCTION]  18 tokens   → keep

TOTAL TOKENS:     119
COMPRESSIBLE:     89 tokens (74.7%)
LATENCY:          8ms`,
  },
  {
    title: "Semantic retrieval",
    subtitle: "CAR-0 · Cosavu Store vector search",
    product: "DataAPI",
    ts: `import { Cosavu } from "@cosavu/sdk"

const cosavu = new Cosavu({ apiKey: process.env.COSAVU_API_KEY })

// Fast vector search over your knowledge base
const result = await cosavu.data.query({
  query: "What is the STAN-1-Mini model?",
  system: "car-0",
  tenant: "my-org",
  topK: 5,
})

for (const chunk of result.chunks) {
  console.log(chunk.score.toFixed(2), chunk.text.slice(0, 60) + "…")
}`,
    py: `from cosavu import Cosavu
import os

cosavu = Cosavu(api_key=os.environ["COSAVU_API_KEY"])

# Fast vector search over your knowledge base
result = cosavu.data.query(
    query="What is the STAN-1-Mini model?",
    system="car-0",
    tenant="my-org",
    top_k=5,
)

for chunk in result.chunks:
    print(f"{chunk.score:.2f}", chunk.text[:60] + "…")`,
    terminal: `$ npx ts-node retrieve.ts
Connecting to api.cosavu.com...
✓ Connected to tenant: my-org

CAR-0 semantic search...
  Scanning Cosavu Store (HNSW)...
  ✓ 5 candidates retrieved

RESULTS:
  0.94  "STAN-1-Mini is a production-trained RL policy that…"
  0.91  "The STAN model outputs a compression target between…"
  0.87  "STAN-1-Mini operates on CPU with sub-5ms inference…"
  0.73  "Each prompt is scored for messiness before routing…"
  0.68  "The priority signal routes calls to cosavu-small…"

DB LATENCY: 12ms`,
  },
  {
    title: "Hybrid re-ranking",
    subtitle: "CAR-1 · Engram 7-signal filter",
    product: "DataAPI",
    ts: `import { Cosavu } from "@cosavu/sdk"

const cosavu = new Cosavu({ apiKey: process.env.COSAVU_API_KEY })

// 7-signal Engram re-ranking — noise filtered before LLM
const result = await cosavu.data.query({
  query: "How does context distillation work?",
  system: "car-1",
  tenant: "my-org",
})

const { pipeline } = result
console.log(\`\${pipeline.candidates} candidates scanned\`)
console.log(\`\${pipeline.filtered} retained after Engram\`)
// 248 candidates → 3 retained`,
    py: `from cosavu import Cosavu
import os

cosavu = Cosavu(api_key=os.environ["COSAVU_API_KEY"])

# 7-signal Engram re-ranking — noise filtered before LLM
result = cosavu.data.query(
    query="How does context distillation work?",
    system="car-1",
    tenant="my-org",
)

p = result.pipeline
print(f"{p.candidates} candidates scanned")
print(f"{p.filtered} retained after Engram")
# 248 candidates → 3 retained`,
    terminal: `$ npx ts-node rerank.ts
Connecting to api.cosavu.com...
✓ Connected to tenant: my-org

CAR-1 pipeline...
  Cosavu Index scan... 248 candidates

  ENGRAM FILTER:
  0.94  chunk_0812  ██████████  ✓ retained
  0.87  chunk_1103  █████████░  ✓ retained
  0.71  chunk_0421  ███████░░░  ✓ retained
  0.23  chunk_0334  ██░░░░░░░░  ✗ filtered (noise)
  0.18  chunk_0892  █░░░░░░░░░  ✗ filtered (noise)

RETAINED: 3 of 248
TOTAL LATENCY: 38ms`,
  },
  {
    title: "Context distillation",
    subtitle: "CAR-1.5 · STAN-guided synthesis",
    product: "DataAPI",
    ts: `import { Cosavu } from "@cosavu/sdk"

const cosavu = new Cosavu({ apiKey: process.env.COSAVU_API_KEY })

// Single coherent context block + synthesised answer
const result = await cosavu.data.query({
  query: "Explain the DataAPI retrieval pipeline end to end",
  system: "car-1.5",
  tenant: "my-org",
  contextBudget: 512,
})

console.log(result.answer)
console.log(result.contextTokens)    // 312 — within budget
console.log(result.pipeline.totalMs) // 188`,
    py: `from cosavu import Cosavu
import os

cosavu = Cosavu(api_key=os.environ["COSAVU_API_KEY"])

# Single coherent context block + synthesised answer
result = cosavu.data.query(
    query="Explain the DataAPI retrieval pipeline end to end",
    system="car-1.5",
    tenant="my-org",
    context_budget=512,
)

print(result.answer)
print(result.context_tokens)    # 312 — within budget
print(result.pipeline.total_ms) # 188`,
    terminal: `$ npx ts-node distill.ts
Connecting to api.cosavu.com...
✓ Connected to tenant: my-org

CAR-1.5 pipeline...
  Cosavu Index scan... 248 candidates
  Engram filter...     3 retained
  Jaccard dedup...     3 unique
  STAN distillation... 3 → 1 context block
  Answer synthesis...  ✓

CONTEXT: 312 tokens (budget: 512)
ANSWER:  "DataAPI retrieval works across three tiers:
          CAR-0 uses Cosavu Store vector search, CAR-1
          adds Engram hybrid re-ranking, CAR-1.5 distils
          evidence into a single coherent context block."
TOTAL LATENCY: 188ms`,
  },
]

// ─── Syntax highlighter ────────────────────────────────────────────────────────

function highlight(code: string, lang: Lang): string {
  const tsKws = ["import", "from", "const", "let", "await", "async", "new", "for", "of", "return", "function", "process"]
  const pyKws = ["import", "from", "for", "in", "print", "await", "def", "return", "class", "os"]

  return code
    .split("\n")
    .map((line) => {
      // escape HTML
      let l = line
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")

      const trimmed = l.trimStart()

      // full comment line
      if (trimmed.startsWith("//") || trimmed.startsWith("#")) {
        return `<span style="color:#9ca3af">${l}</span>`
      }

      // stash strings with placeholders
      const strs: string[] = []
      l = l.replace(/"[^"\\]*(?:\\.[^"\\]*)*"|'[^'\\]*(?:\\.[^'\\]*)*'|`[^`\\]*(?:\\.[^`\\]*)*`/g, (m) => {
        strs.push(m)
        return `\x00S${strs.length - 1}\x00`
      })

      // keywords
      const kws = lang === "py" ? pyKws : tsKws
      for (const kw of kws) {
        l = l.replace(new RegExp(`\\b(${kw})\\b`, "g"), `\x01$1\x01`)
      }

      // numbers
      l = l.replace(/\b(\d+\.?\d*)\b/g, `\x02$1\x02`)

      // apply colours
      l = l
        .replace(/\x01([^\x01]+)\x01/g, '<span style="color:#3b82f6">$1</span>')
        .replace(/\x02([^\x02]+)\x02/g, '<span style="color:#f97316">$1</span>')

      // restore strings
      strs.forEach((s, i) => {
        l = l.replace(`\x00S${i}\x00`, `<span style="color:#16a34a">${s}</span>`)
      })

      return l || "&nbsp;"
    })
    .join("\n")
}

// ─── Component ────────────────────────────────────────────────────────────────

export function FeaturesSection() {
  const [active, setActive] = useState(0)
  const [lang, setLang] = useState<Lang>("ts")
  const [copied, setCopied] = useState(false)

  const feature = features[active]
  const code = lang === "ts" ? feature.ts : feature.py

  function copy() {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-24">
      <div className="mb-12 space-y-3">
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Features</p>
        <h2 className="font-mono text-3xl font-normal text-foreground">
          Everything you need to build<br />
          <span className="bg-[#3EFFFC] text-black px-2 py-1">context-intelligent</span> LLM apps.
        </h2>
      </div>

      <div className="grid grid-cols-1 border border-border lg:grid-cols-[360px_1fr]">

        {/* ── Left: feature list ── */}
        <div className="border-b border-border lg:border-b-0 lg:border-r lg:divide-y lg:divide-border">
          {features.map((f, i) => (
            <button
              key={f.title}
              onClick={() => setActive(i)}
              suppressHydrationWarning
              className={`relative w-full text-left flex items-start gap-4 px-5 py-5 transition-colors duration-150 ${
                active === i
                  ? "bg-background"
                  : "bg-foreground/[0.015] hover:bg-background"
              } ${i < features.length - 1 ? "border-b border-border lg:border-b-0" : ""}`}
            >
              {/* diamond icon */}
              <span className={`mt-0.5 shrink-0 text-base leading-none transition-colors ${active === i ? "text-foreground" : "text-muted-foreground/25"}`}>
                {active === i ? "◆" : "◇"}
              </span>

              <div className="min-w-0 flex-1">
                <p className={`font-mono text-sm font-semibold leading-snug ${active === i ? "text-foreground" : "text-muted-foreground"}`}>
                  {f.title}
                </p>
                <p className="font-mono text-xs text-muted-foreground mt-1 leading-snug">{f.subtitle}</p>
                <span className={`inline-block mt-2 font-mono text-[9px] uppercase tracking-widest px-1.5 py-0.5 border ${
                  f.product === "ContextAPI"
                    ? "border-[#3EFFFC]/30 text-[#3EFFFC]"
                    : "border-border text-muted-foreground"
                }`}>
                  {f.product}
                </span>
              </div>

              {/* active dot */}
              {active === i && (
                <span className="absolute top-4 right-4 size-1.5 rounded-full bg-foreground shrink-0" />
              )}
            </button>
          ))}
        </div>

        {/* ── Right: code + terminal ── */}
        <div className="flex flex-col">

          {/* Language tabs */}
          <div className="flex items-center border-b border-border bg-background">
            {(["ts", "py"] as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                suppressHydrationWarning
                className={`px-4 py-2.5 font-mono text-xs transition-colors ${
                  lang === l
                    ? "text-foreground border-b-2 border-foreground -mb-px bg-background"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {l === "ts" ? "TypeScript" : "Python"}
              </button>
            ))}
            <button
              onClick={copy}
              suppressHydrationWarning
              className="ml-auto px-4 py-2.5 font-mono text-[10px] uppercase tracking-wide text-muted-foreground hover:text-foreground transition-colors"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>

          {/* Code block */}
          <div className="flex-1 overflow-auto px-6 py-5 min-h-[280px]">
            <pre
              className="font-mono text-xs leading-relaxed text-foreground"
              dangerouslySetInnerHTML={{ __html: highlight(code, lang) }}
            />
          </div>

          {/* Terminal output */}
          <div className="border-t border-border bg-foreground">
            <div className="flex items-center px-4 py-2.5 border-b border-background/10">
              <span className="font-mono text-[10px] uppercase tracking-widest text-background/50">Terminal Output</span>
            </div>
            <pre className="px-5 py-4 font-mono text-[11px] leading-relaxed text-background/70 overflow-y-auto max-h-[220px] whitespace-pre-wrap">
              {feature.terminal}
            </pre>
          </div>

        </div>
      </div>
    </section>
  )
}
