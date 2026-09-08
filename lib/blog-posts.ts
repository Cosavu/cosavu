export type Post = {
  slug: string
  category: "Research" | "Engineering" | "Product" | "Customer"
  date: string
  readTime: string
  title: string
  excerpt: string
  author: string
  featured?: boolean
  coverImage?: string
  customPage?: boolean
  content: string
}

export const posts: Post[] = [
  {
    slug: "the-pixel-tax",
    category: "Research",
    date: "2026-09-08",
    readTime: "14 min",
    title: "The Pixel Tax",
    excerpt:
      "GPT-6 Astra made the screen a universal interface. The bottleneck is no longer connectivity — it is deciding which context deserves compute.",
    author: "Cosavu Research",
    featured: true,
    customPage: true,
    coverImage: "/blog/the-pixel-tax/fig2_token_physics.png",
    content: `There is a tempting interpretation of GPT-6 Astra: connectors are dead, MCP is dead, the agent can simply use the computer.

That interpretation is directionally interesting and architecturally incomplete. Astra changes something more fundamental than the transport. It makes connectivity cheap.

The screen is becoming a universal compatibility layer. But a screen is a remarkably good interface for a human and a remarkably bad representation of enterprise context.`,
  },
  {
    slug: "stan-1-mini-training",
    category: "Research",
    date: "2026-04-22",
    readTime: "12 min",
    title: "STAN-1-Mini: Training a 12M-parameter RL policy to compress prompts",
    excerpt: "How we trained a tiny reinforcement learning model to outperform every prompt-compression heuristic on the market — and why 12M parameters was exactly the right size.",
    author: "Asha Krishnan",
    content: `Most prompt-compression systems we benchmarked at the start of 2024 were heuristic stacks dressed up as research. Strip stopwords. Remove filler phrases. Truncate context. Maybe run an LLM-as-compressor pass. The results felt impressive on cherry-picked examples and collapsed everywhere else.

We wanted something that actually adapted to the prompt in front of it — light touch on lean prompts, aggressive on bloated ones — without dragging a 70B model into the inference path.

## Why a 12M-parameter model

The unit of work we cared about wasn't language generation. It was a small set of structural decisions: how messy is this prompt, how much can we afford to compress, which tier of compressor should handle it. That's a classification problem dressed up as policy learning. You don't need a frontier model to make those calls.

We sized STAN-1-Mini against three constraints:

- **Sub-5ms inference on CPU.** Adding even 20ms of overhead before the LLM call kills the business case for compression.
- **Fits in a single CPU cache line of activations.** Means it runs on a worker thread without contending for the main inference path.
- **Trainable on a single H100 in under 12 hours.** Iteration speed matters more than parameter count for this class of problem.

12M parameters threaded those three needles. Going smaller hurt the messiness score's accuracy on adversarial prompts. Going larger added latency without lifting the F1.

## The reward function

Every paper on RL-for-compression we read used proxy rewards: ROUGE against a target, BLEU against a reference, or task-accuracy on a downstream benchmark. We tried all three. They all fail in production.

The reward we ended up shipping has four terms:

- **Compression ratio.** Tokens removed divided by input tokens. We want this high, but only conditionally.
- **Intent preservation.** A judge model compares the optimised prompt to the original and scores whether a downstream model would answer the same question. Cosine similarity on embedding-space wasn't enough — we needed a tasked judge.
- **Latency penalty.** Compression that takes longer than the savings it produces is negative-value. The reward subtracts a wall-clock cost.
- **Calibration term.** If the policy emits a compression target of 60% but the prompt is already clean, that's a bad call even if compression succeeds. We penalise mismatched signals.

The calibration term was the unlock. Without it, the policy learns to be aggressive everywhere because aggressive compression scores well on average. With it, the policy learns when *not* to compress — which is most of the time.

## What \`auto\` mode actually does

When a request arrives at ContextAPI, STAN-1-Mini reads three things: the raw token count, the typed PromptIR block structure, and a small set of structural features (entropy, repetition rate, named-entity density). It outputs three numbers:

- A compression target between 10% and 90%.
- A messiness score between 0 and 1.
- A priority signal that routes to \`cosavu-small\`, \`cosavu-medium\`, or \`cosavu-large\`.

The rest of the pipeline is deterministic. Block rewriting, PII scrubbing, governance — those are all rule-based passes that respect the targets STAN sets.

## Results

On our internal benchmark (2,400 production prompts sampled across customer tenants), STAN-1-Mini lifts average compression from 31% (rule-based baseline) to 48% with no measurable drop in downstream task accuracy. p99 inference latency is 4.2ms on a single CPU core.

The bigger result, though, is that the variance dropped by a factor of 3. The rule-based baseline either over-compressed (losing intent) or under-compressed (saving nothing). STAN-1-Mini stays in the productive band on 96% of inputs.

## What's next

STAN-1-Mini is shipping in ContextAPI now — every \`optimize\` call is routed through it. The next version (STAN-1, full-size) is in training and adds streaming compression for very long contexts. We'll write that one up when it lands.`,
  },
  {
    slug: "engram-filter",
    category: "Engineering",
    date: "2026-04-15",
    readTime: "8 min",
    title: "The Engram filter: 7 signals, one score, no false positives",
    excerpt: "Inside CAR-1's hybrid re-ranking layer. Why semantic similarity isn't enough, and what we add on top of it to filter noise from production retrieval.",
    author: "Daniel Park",
    content: `Pure vector search is a great default until it isn't. The failure mode is predictable: semantically similar but topically wrong. \`how do I cancel my subscription\` retrieves the refund policy. \`what's the password reset flow\` retrieves the account deletion guide. Both pairs have high cosine similarity. Neither is what the user asked.

We hit this in production constantly. The fix wasn't a better embedding model — it was a re-ranking layer that combines semantic similarity with six other signals and gates on diversity.

We call it the Engram filter. It runs on every CAR-1 query and most CAR-1.5 queries.

## The seven signals

Each candidate chunk gets a score from each signal, normalised to [0, 1]. The composite score is a weighted sum. The weights below are tuned per-tenant but the defaults work well across most workloads:

- **Semantic similarity (35%).** Cosine distance against the query embedding. The baseline signal.
- **Lexical recall (30%).** Fraction of query terms that appear in the chunk. Catches the cases where two passages are semantically close but the chunk doesn't actually contain the answer.
- **IDF recall (18%).** Same as lexical recall but weighted by inverse document frequency. Rare terms count more.
- **Bigram overlap (12%).** Overlapping 2-word phrases between query and chunk. Catches phrase-level matches that pure unigram recall misses.
- **Lexical precision (14%).** Inverse of how much of the chunk is *not* relevant. Penalises long chunks that happen to contain query terms by accident.
- **Exact match (6%).** Did the literal query string appear in the chunk? Small weight but a strong tiebreaker.
- **Rank prior (2%).** Where did the vector search rank this chunk? Slight pull toward the original ranking when other signals tie.

## The zero-overlap penalty

The single most important rule in the filter isn't one of the seven signals. It's a hard penalty: if a chunk has zero query-term overlap, we multiply its score by 0.25.

This sounds aggressive. It is. But the pattern we kept seeing was vector search returning chunks that shared topic vocabulary with the query but didn't actually contain any of the *specific* terms the user typed. The user asks for "STAN-1-Mini latency" and gets back a chunk about "the inference performance of small models." Semantically similar, lexically empty.

The penalty doesn't filter them out entirely — sometimes those passages really are the best answer. But it pushes them down the ranking enough that better-grounded chunks rise to the top first.

## Diversity gating

After scoring, before returning, we run a diversity pass. Each retained chunk has to be at least 22% novel against every chunk already in the result set, measured by Jaccard distance on a 5-gram representation. Near-duplicates get gated out.

This sounds like a small detail. It's not. Without diversity gating, the top-5 results for a popular question are often five paraphrases of the same source paragraph. The model sees redundant context, the user sees a wall of repetition.

## Numbers

Across our internal eval set, Engram lifts retrieval F1 from 0.71 (vector search alone) to 0.91. The relative gain is bigger on adversarial queries — where vector search alone scores 0.52, Engram scores 0.84.

Adversarial here means: queries we've manually constructed to be semantically close to the wrong answer. Production queries are usually less hostile, but the bias matters: when something goes wrong, you want it to fail in a way users can debug, not in a way that confidently retrieves nonsense.

## When you don't want it

Engram is overkill for some workloads. If your tenant has clean, well-structured documents and queries that closely match the document language, CAR-0 (pure vector search) is faster and almost as accurate. The Engram filter adds ~20ms of latency.

We default to CAR-1 (with Engram) for new tenants because that's where the failure-mode pain shows up. Customers can opt down to CAR-0 if their data shape allows it.`,
  },
  {
    slug: "no-chroma-no-faiss",
    category: "Engineering",
    date: "2026-04-08",
    readTime: "6 min",
    title: "Why we don't use ChromaDB or FAISS",
    excerpt: "We started with off-the-shelf vector stores. Three rewrites later, we built our own. Here's what broke and what we learned.",
    author: "Tomás Reyes",
    content: `Our v0 was ChromaDB. Our v1 was FAISS behind a thin Python wrapper. Our v2 was a fork of FAISS with custom shard management. Our v3 — which is what ships today — is our own vector index, our own storage layer, and zero external dependencies in the hot path.

This is a short note on why we made that journey. It's not a critique of either project. Both are excellent at what they were designed for. They just weren't designed for what we needed.

## The Chroma chapter

We started with Chroma because it's the fastest path from zero to a working RAG demo. It still is. For tenants with under 100k chunks, Chroma is genuinely great and our recommendation if you don't need anything we offer.

The break for us came around 2M chunks per tenant. Specifically:

- **Cold start.** Our per-tenant collection model meant cold tenants paid a startup cost for index loading that we couldn't amortise.
- **Operational opaqueness.** When a query was slow, we couldn't tell whether the bottleneck was disk, RAM, or the kernel. Chroma's profiling story wasn't there yet.
- **Schema evolution.** Adding a new metadata field meant reindexing.

We hit the first two limits within a quarter. The third one was the breaking change.

## The FAISS chapter

We moved to FAISS for the index, with a Postgres-backed metadata store on the side. This solved the cold-start problem and gave us first-class observability — FAISS's IVF indexes are well-instrumented and we could finally see where queries were spending time.

The new problem: operational complexity. FAISS gives you index primitives. It does not give you sharding, replication, online retraining, or multi-tenant isolation. We built all of those.

After six months we'd written 11,000 lines of glue code around FAISS. Most of it was load balancing across shard replicas, cache eviction policies, and pre-warming logic for tenants we knew were about to wake up. None of it was the interesting part of the problem.

The breaking change here was the realisation that we were building a database, not using one.

## Building our own

The v3 system is purpose-built for our workload, which has three specific shapes:

- **Multi-tenant.** Tens of thousands of small-to-medium collections, not a handful of giant ones. Per-tenant isolation is non-negotiable.
- **Burst-and-idle.** A tenant might do nothing for 12 hours and then 50,000 queries in 5 minutes. We need to spin up fast, spin down faster.
- **Hybrid retrieval.** Vector search is one signal of seven (see the Engram post). The index needs to surface candidates that get heavily re-ranked downstream.

Building for those constraints let us make decisions FAISS and Chroma can't make. Our index format is unique to our workload. Our shard placement algorithm is unique to our workload. Our query planner cuts work the moment Engram tells it to.

## What we kept from FAISS

We didn't reinvent the math. The actual vector arithmetic in our index uses ideas from FAISS (HNSW graph construction, product quantisation for high-dim vectors). What changed was everything around the math: the layer that decides which shard to query, how to merge results, when to evict cached buffers.

## What we kept from Chroma

The shape of the developer API. Chroma's mental model — collections, metadata filters, simple add/query/delete operations — is the right one. Our SDK ergonomics owe a lot to it.

## What we tell early-stage teams

Use Chroma. Honestly. If you're building your first RAG product, the right vector store is the one that lets you ship a demo this week. You won't hit our problems until you're way past where Chroma stops being good.

The moment you find yourself writing more than 1,000 lines of glue around your vector store, that's the signal you might need something purpose-built. Until then, Chroma is fine.`,
  },
  {
    slug: "introducing-vexa-agent",
    category: "Product",
    date: "2026-04-01",
    readTime: "5 min",
    title: "Introducing VexaAgent — production agents you can actually trust",
    excerpt: "Today we're opening the private beta of VexaAgent, an agent runtime built on ContextAPI, DataAPI, and Vexa-1.",
    author: "Maya Iyer",
    content: `Agent frameworks have a credibility problem. Every framework demo works. Almost no agent built on those frameworks survives contact with production.

The failure modes are predictable:

- The agent hallucinates a tool call.
- The agent forgets it already retrieved the answer two steps ago.
- The agent burns tokens looping until a budget cap stops it.
- The agent confidently produces an output with no traceable evidence.

We've been building infrastructure that makes those failure modes harder to hit — ContextAPI for token-aware prompt construction, DataAPI for grounded retrieval — and we kept hearing the same question from customers using both: *Can you give us the loop too?*

Today we're opening the private beta of **VexaAgent**.

## What it is

VexaAgent is a production agent runtime. You describe a goal, give it tools, point it at a DataAPI tenant. It plans, retrieves, composes, and verifies in a tight loop — every step grounded, every output cited, every token accounted for.

The runtime is built on three Cosavu primitives:

- **ContextAPI** wraps every Vexa-1 call. Prompts are typed, compressed, and budget-enforced before they reach the model.
- **DataAPI** is the default retrieval tool. Grounding isn't optional — the agent can't compose a final response without at least one DataAPI call.
- **Vexa-1** is the underlying reasoning model. Trained specifically for tool-use and multi-step planning.

## What's different

We made three opinionated decisions that distinguish VexaAgent from the agent frameworks we'd seen.

**Grounding is required, not optional.** Every final response cites at least one retrieved document. The runtime blocks outputs that don't cite. This eliminates the "confident hallucination" failure mode at the architectural level.

**The loop has a budget, not a step count.** Instead of "max 10 steps", the runtime tracks token spend and tool-call cost. The agent decides when to stop based on remaining budget. This eliminates the "ran out of steps mid-task" failure mode.

**State is keyed and persistent.** Every intermediate reasoning step, every tool output, every retrieval result is logged and queryable. You can replay any agent run end-to-end. This eliminates the "what did the agent actually do" debugging problem.

## What it's good at

We've been running closed beta with eight customers since January. The workloads where VexaAgent has been a clear win:

- **Customer support copilots.** Drafting responses grounded in policy docs and ticket history.
- **Internal research.** Multi-source synthesis across knowledge bases with full citations.
- **Triage and routing.** Reading incoming requests, classifying, dispatching to the right team.

The workloads where it's less mature: creative generation, open-ended ideation, anything where grounding isn't a meaningful constraint.

## Getting access

VexaAgent is invite-only for now. We're onboarding teams that are already on ContextAPI or DataAPI and that have a specific production workflow in mind. If that's you, request access from your account team or via the [contact page](/contact).

We'll open the public beta later this quarter once we're confident the runtime handles the edge cases that show up at 10× our current load.`,
  },
  {
    slug: "promptir",
    category: "Research",
    date: "2026-03-21",
    readTime: "10 min",
    title: "PromptIR: a typed intermediate representation for prompts",
    excerpt: "Treating prompts like a compiler input. How typed blocks let us optimise without losing intent — and why every block has its own compression strategy.",
    author: "Asha Krishnan",
    content: `Compilers don't optimise source code directly. They lift it into an intermediate representation, transform it there, and lower it back. The IR is where the interesting work happens — it's typed, structured, and easier to reason about than the surface syntax.

We took that idea seriously for prompts.

## The problem with treating prompts as strings

Every prompt-optimisation tool we benchmarked treated prompts as opaque strings. "Remove filler words." "Truncate to N tokens." "Run an LLM-as-compressor pass." These are string-level operations. They work, but they're brittle.

A persona instruction (\`You are an expert tax accountant\`) and a retrieved-context block (\`According to IRS Publication 17...\`) deserve completely different compression strategies. Treating them the same is the source of half the failure modes we see in production.

## The PromptIR block types

PromptIR splits an incoming prompt into one or more typed blocks. Each block has a type, a token count, and a set of constraints that determine how aggressively it can be compressed.

- **IDENTITY.** Persona or role assignment. Compressed lightly — these are short, semantically dense, and changing them shifts model behaviour.
- **INSTRUCTION.** What the model should do. Heavy rewriting allowed. We can rephrase, drop hedges, switch passive to active voice.
- **CONTEXT.** Retrieved documents or background information. Aggressive truncation allowed. We rank sentences by relevance and drop tail.
- **CONSTRAINT.** Output format, length, behavioural rules. Almost never touched. These are load-bearing.
- **EXAMPLE.** Few-shot demonstrations. Compressed by deduplicating across examples — if three examples all start with the same template, we keep one.
- **OUTPUT_FORMAT.** Schema or template specification. Never compressed. Touching these breaks downstream parsers.

## The parser

The parser is a rule-based lexer with heuristic fallbacks. We tried training a neural parser. It was slower and less accurate than well-written rules.

The rules detect blocks via three signals:

- **Anchor phrases.** "You are", "Given the following", "Respond in the format" — strong indicators of block type.
- **Structural position.** Top of prompt usually contains IDENTITY. Closing lines usually contain OUTPUT_FORMAT.
- **Lexical patterns.** XML-style tags (\`<context>\`), markdown headers, JSON skeletons — all signals we use.

When the rules can't classify a block confidently, it goes into a catch-all \`UNTYPED\` bucket that gets the most conservative compression policy.

## Why typed blocks unlock better compression

A heuristic system asking "how aggressively should I compress this prompt?" has one knob. The compression ratio is averaged across the whole prompt. That's a bad average — different parts of the prompt have wildly different compressibility.

A PromptIR-aware system has one knob per block type. We can compress CONTEXT at 70% while leaving OUTPUT_FORMAT at 0%. The same overall compression ratio, but the parts that mattered are preserved.

This is the entire reason ContextAPI's downstream task accuracy hasn't dropped while compression has gone up. We're not compressing more aggressively. We're compressing more *targetedly*.

## The lowering pass

Once the optimisation is done, the IR has to lower back to a string the LLM can consume. We considered keeping it in some structured form (JSON, XML), but the latency hit of asking models to parse structured wrappers was higher than the win.

The lowering pass renders each block back to natural language, in the original order, with the compression applied. The output looks like a normal prompt — just smaller.

## What's next

Two open research questions we're working on:

- **Cross-block optimisation.** Some compressions are only safe if you can see two blocks together. We're prototyping a second pass that runs after per-block compression.
- **Learned block types.** The current rule-based parser handles 92% of prompts well. The remaining 8% need a smarter classifier. We're experimenting with a small encoder model.

Both will land in a future post.`,
  },
  {
    slug: "stan-cpu-inference",
    category: "Engineering",
    date: "2026-03-14",
    readTime: "7 min",
    title: "Sub-5ms inference on CPU — STAN's deployment story",
    excerpt: "How we got an RL policy network running fast enough that no one notices it's there. ONNX runtime, quantization, and the bottleneck nobody talks about.",
    author: "Daniel Park",
    content: `The hardest thing about deploying STAN-1-Mini was making it invisible.

ContextAPI's value prop is "your bill drops by 50%, your latency stays the same." If we add 50ms of inference overhead to do prompt analysis, we eat half the latency budget before the LLM call. So the deployment requirement was sub-5ms p99 — and that had to hold under bursty production load on commodity CPUs.

We hit it. Here's the short version of how.

## The bottleneck nobody talks about

When you profile a small ML model in production, the model inference is not the bottleneck. The tokenizer is.

For STAN-1-Mini, the model itself takes about 1.2ms on a single CPU core. Tokenization, when we started, was taking 8ms. The 12M-parameter neural network was doing less work than the regex-based pre-processing.

We rewrote the tokenizer in Rust, exposed via PyO3. New cost: 0.4ms. That single change moved us from p99 of 14ms to p99 of 6ms.

## ONNX runtime

We trained the model in PyTorch. We didn't ship it in PyTorch.

ONNX runtime with the CPU execution provider is meaningfully faster than PyTorch for small inference workloads — primarily because it can fuse operators that PyTorch leaves separate. For our model architecture, the speedup was ~2.5×.

The conversion process is mostly painless if you stay inside the ops ONNX supports. We had to rewrite one custom layer that used a fancy indexing pattern PyTorch handles natively. Worth it.

## Quantization

Post-training INT8 quantization with per-channel calibration. We quantised everything except the final classification heads (which we kept in FP32 because they're tiny and the precision matters for the policy outputs).

Quantization dropped model size from 48MB to 13MB and inference time by another 30%. We saw no measurable degradation in downstream policy quality on our eval set.

## Threading model

The inference path runs on a dedicated thread pool, separate from the main request thread pool. This matters because ContextAPI's main thread is doing a lot of work — parsing PromptIR blocks, running the rule-based compression, talking to the LLM. We don't want STAN inference contending with that.

Each inference task takes a single CPU core and runs to completion. We deliberately do not batch — batching would add latency on the per-request critical path, and our QPS is high enough that we get throughput from concurrency, not batching.

## Cache pre-warming

The first STAN-1-Mini inference on a fresh worker takes ~80ms because the ONNX runtime is JIT-compiling kernels and pulling weights from disk. We pre-warm by running a dummy inference at worker startup, before the worker accepts traffic.

That cuts cold-start to <2ms. Workers that pass health checks have already done their warm-up.

## Failover

What happens if the ONNX runtime crashes, the worker hangs, or weights fail to load? The pipeline falls back to a calibrated heuristic. The fallback is the rule-based system we used before STAN existed. It scores worse but doesn't fail.

We monitor fallback rate as a SLI. Current rate is <0.01%.

## Numbers

Final p99 inference latency: 4.2ms on a single core of a generic x86 worker. Cold-start: <2ms. Memory footprint: 18MB per worker (quantised weights + ONNX runtime overhead).

The deployment story is rarely the headline of an ML system — but it's where these systems actually win or lose. STAN-1-Mini works in production because the deployment was treated as a research problem of its own.`,
  },
  {
    slug: "northwind-case-study",
    category: "Customer",
    date: "2026-03-07",
    readTime: "4 min",
    title: "How Northwind cut their LLM bill by 47% in three weeks",
    excerpt: "A short customer story about replacing four separate vendors with Cosavu — and what they did with the saved budget.",
    author: "Ben Hartley",
    content: `Northwind is a 600-person sales platform with an AI copilot embedded in every workflow. Their LLM bill in January 2026 was meaningfully larger than their entire infrastructure budget for the previous year.

Three weeks after switching to ContextAPI in front of their existing LLM, that bill dropped 47%. Here's the short version of how.

## The setup

Northwind's copilot makes roughly 14 million LLM calls per month across:

- Email drafting
- Meeting summarisation
- Pipeline analysis
- Customer-facing chat

The average prompt before optimisation was 2,800 tokens. After optimisation it was 1,470. The model they're calling charges per input token at the high end of frontier pricing.

## The integration

The integration took one engineer two days. The code change is small — they wrap their existing LLM client with a ContextAPI \`optimize\` call:

\`\`\`ts
// before
const response = await openai.chat.completions.create({
  messages: [...],
})

// after
const optimised = await cosavu.context.optimize({
  prompt: buildPromptFromMessages(messages),
  budget: 2000,
})

const response = await openai.chat.completions.create({
  messages: rebuildMessages(optimised.optimizedPrompt),
})
\`\`\`

They rolled it out behind a feature flag at 5% traffic, monitored downstream task accuracy on their internal eval set for 48 hours, and rolled to 100% when the numbers held.

## The results

Three weeks in:

- **Token volume to LLM:** down 47.5%
- **LLM bill:** down 47% (the small gap is because our compression cost gets added on top — net savings still 35-40% depending on tier)
- **p99 latency:** unchanged
- **Downstream accuracy:** within statistical noise of baseline (we measured a 0.3% relative drop, within their eval set's natural variance)

The latency parity surprised them. Adding any layer between an app and an LLM usually adds latency. ContextAPI adds ~14ms median, which is small enough to disappear inside the LLM's own variance.

## What they did with the savings

Northwind's CFO had been holding back agentic features because the projected token cost was prohibitive. With the bill cut nearly in half, they shipped a multi-step research agent that had been on the roadmap for two quarters.

The new agent makes more LLM calls than the previous workflow. Their *total* bill is back near where it was before — but they're now running a meaningfully more capable product on the same budget.

## What we learned

A few things from working with Northwind that we've since rolled into product:

- **Eval parity matters more than savings.** The decision to roll to 100% wasn't about the cost number — it was about the accuracy number. We've since made our SDK's eval-mode output more detailed.
- **Latency is the second concern, every time.** No customer has ever said "yes" to compression that adds visible latency, no matter how big the savings. The latency budget is non-negotiable.
- **Tier-based pricing is the right model.** Northwind is on a Frontier model. Our compression cost there is a small fraction of what we save them. On a Lite model, our cost would be pennies. The adaptive rate matches the value delivered.

Northwind's letting us share this in part because they ran the rollout cleanly and they want their integration to be reproducible. If your stack looks similar — a SaaS product with high-volume LLM calls on a premium model — the same migration pattern works.`,
  },
]

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug)
}

export function getOtherPosts(currentSlug: string, limit = 3): Post[] {
  return posts.filter((p) => p.slug !== currentSlug).slice(0, limit)
}
