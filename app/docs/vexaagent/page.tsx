import Link from "next/link"
import { CodeBlock, CodeTabs } from "@/components/docs-code"

export default function VexaAgentDocs() {
  return (
    <article className="font-mono">

      <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
        VexaAgent · Overview
      </p>
      <h1 className="text-4xl font-normal leading-tight text-foreground tracking-tight mb-6">
        VexaAgent
      </h1>
      <p className="text-base leading-loose text-muted-foreground max-w-2xl mb-16">
        VexaAgent is a production agent runtime built on ContextAPI, DataAPI, and Vexa-1. You describe a goal and provide tools — the agent plans, retrieves, composes, and verifies in a single loop.
      </p>

      <div className="border-l-2 border-yellow-600 bg-yellow-600/5 px-5 py-4 my-8">
        <p className="text-[10px] uppercase tracking-widest text-yellow-700 mb-2">Private beta</p>
        <p className="text-xs text-foreground leading-relaxed">
          VexaAgent is currently in private beta. Request access from the <Link href="/contact" className="text-foreground underline underline-offset-4">contact page</Link> or your account team. Endpoints below are stable but the SDK surface may change before GA.
        </p>
      </div>

      {/* ── How it works ── */}
      <h2 id="overview" className="text-2xl font-normal text-foreground tracking-tight mt-20 mb-4 scroll-mt-24">
        How an agent runs
      </h2>
      <p className="text-sm leading-loose text-muted-foreground mb-6">
        Every VexaAgent invocation follows a four-stage loop. The loop continues until the goal is satisfied or the budget is exhausted.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 my-8">
        {[
          { n: "01", t: "Plan", d: "Decompose the goal into discrete steps." },
          { n: "02", t: "Retrieve", d: "Pull grounded context via DataAPI." },
          { n: "03", t: "Compose", d: "Run Vexa-1 with a ContextAPI-optimised prompt." },
          { n: "04", t: "Verify", d: "Check output, cite sources, retry on failure." },
        ].map((s) => (
          <div key={s.n} className="border border-border p-5">
            <p className="text-[10px] uppercase tracking-widest text-[#3EFFFC] mb-3">{s.n}</p>
            <p className="text-sm font-semibold text-foreground">{s.t}</p>
            <p className="text-[11px] text-muted-foreground mt-2 leading-relaxed">{s.d}</p>
          </div>
        ))}
      </div>

      {/* ── Running an agent ── */}
      <h2 id="run" className="text-2xl font-normal text-foreground tracking-tight mt-20 mb-4 scroll-mt-24">
        Run an agent
      </h2>
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-1 border border-[#3EFFFC]/30 text-[#3EFFFC]">POST</span>
        <code className="text-sm text-foreground">/v1/agents/run</code>
      </div>
      <p className="text-sm leading-loose text-muted-foreground mb-6">
        The simplest agent invocation: pass a goal, point at a tenant, and let the runtime decide which tools to call.
      </p>

      <CodeTabs
        samples={[
          {
            lang: "ts",
            label: "TypeScript",
            code: `const run = await cosavu.agents.run({
  goal: "Draft a refund response for ticket #4821 citing our policy docs.",
  tenant: "my-org",
  maxSteps: 8,
})

console.log(run.output)
console.log(\`Used \${run.toolCalls.length} tools in \${run.totalMs}ms\`)`,
          },
          {
            lang: "py",
            label: "Python",
            code: `run = cosavu.agents.run(
    goal="Draft a refund response for ticket #4821 citing our policy docs.",
    tenant="my-org",
    max_steps=8,
)

print(run.output)
print(f"Used {len(run.tool_calls)} tools in {run.total_ms}ms")`,
          },
        ]}
      />

      {/* ── Tools ── */}
      <h2 id="tools" className="text-2xl font-normal text-foreground tracking-tight mt-20 mb-4 scroll-mt-24">
        Custom tools
      </h2>
      <p className="text-sm leading-loose text-muted-foreground mb-6">
        Define your own tools to give the agent access to your APIs, databases, or systems. Each tool is a typed function the agent can call:
      </p>

      <CodeTabs
        samples={[
          {
            lang: "ts",
            label: "TypeScript",
            code: `import { defineTool } from "@cosavu/sdk"

const getTicket = defineTool({
  name: "get_ticket",
  description: "Fetch a customer support ticket by ID.",
  parameters: {
    ticketId: { type: "string", description: "Support ticket ID" },
  },
  handler: async ({ ticketId }) => {
    const res = await fetch(\`https://my-app.com/api/tickets/\${ticketId}\`)
    return res.json()
  },
})

const run = await cosavu.agents.run({
  goal: "Summarise ticket #4821 in two sentences.",
  tools: [getTicket],
})`,
          },
          {
            lang: "py",
            label: "Python",
            code: `from cosavu import define_tool

@define_tool(
    name="get_ticket",
    description="Fetch a customer support ticket by ID.",
    parameters={"ticket_id": {"type": "string"}},
)
def get_ticket(ticket_id: str):
    res = httpx.get(f"https://my-app.com/api/tickets/{ticket_id}")
    return res.json()

run = cosavu.agents.run(
    goal="Summarise ticket #4821 in two sentences.",
    tools=[get_ticket],
)`,
          },
        ]}
      />

      {/* ── Streaming ── */}
      <h2 id="streaming" className="text-2xl font-normal text-foreground tracking-tight mt-20 mb-4 scroll-mt-24">
        Streaming
      </h2>
      <p className="text-sm leading-loose text-muted-foreground mb-6">
        Stream agent events as they happen — useful for surfacing progress to end users:
      </p>

      <CodeBlock
        lang="ts"
        code={`const stream = await cosavu.agents.stream({
  goal: "Research the latest Cosavu blog posts and summarise.",
  tenant: "my-org",
})

for await (const event of stream) {
  switch (event.type) {
    case "plan":      console.log("Plan:", event.steps); break
    case "tool_call": console.log("Calling:", event.tool); break
    case "token":     process.stdout.write(event.delta); break
    case "complete":  console.log("\\nDone:", event.output); break
  }
}`}
      />

      <h3 className="text-base font-semibold text-foreground tracking-tight mt-10 mb-4">Event types</h3>
      <div className="border border-border my-6 overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border bg-foreground/3">
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Type</th>
              <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">When emitted</th>
            </tr>
          </thead>
          <tbody>
            {[
              { t: "plan", w: "Once, after the agent decomposes the goal." },
              { t: "tool_call", w: "Each time a tool is invoked." },
              { t: "tool_result", w: "When a tool returns." },
              { t: "token", w: "For each token emitted by Vexa-1." },
              { t: "complete", w: "When the agent finishes successfully." },
              { t: "error", w: "On any unrecoverable error." },
            ].map((row, i, arr) => (
              <tr key={row.t} className={i !== arr.length - 1 ? "border-b border-border" : ""}>
                <td className="px-5 py-3 font-mono text-foreground"><code className="text-[11px]">{row.t}</code></td>
                <td className="px-5 py-3 font-mono text-muted-foreground leading-relaxed">{row.w}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── Background mode ── */}
      <h2 id="background" className="text-2xl font-normal text-foreground tracking-tight mt-20 mb-4 scroll-mt-24">
        Background mode
      </h2>
      <p className="text-sm leading-loose text-muted-foreground mb-6">
        For long-running workflows, start an agent and receive a job ID. Poll status or subscribe to a webhook:
      </p>

      <CodeBlock
        lang="ts"
        code={`const job = await cosavu.agents.runAsync({
  goal: "Generate a competitive analysis report.",
  webhook: "https://my-app.com/cosavu/callback",
})

console.log(job.id) // "agt_a1b2c3..."`}
      />

      {/* ── Footer nav ── */}
      <div className="mt-20 pt-8 border-t border-border flex items-center justify-between text-xs">
        <Link href="/docs/dataapi" className="text-foreground hover:underline underline-offset-4">
          ← DataAPI
        </Link>
        <Link href="/docs/errors" className="text-foreground hover:underline underline-offset-4">
          Errors →
        </Link>
      </div>

    </article>
  )
}
