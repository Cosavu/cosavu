"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

const featured = {
  category: "Research",
  date: "2026-04-22",
  readTime: "12 min",
  title: "STAN-1-Mini: Training a 12M-parameter RL policy to compress prompts",
  excerpt: "How we trained a tiny reinforcement learning model to outperform every prompt-compression heuristic on the market — and why 12M parameters was exactly the right size.",
  author: "Asha Krishnan",
  slug: "#",
}

const posts = [
  {
    category: "Engineering",
    date: "2026-04-15",
    readTime: "8 min",
    title: "The Engram filter: 7 signals, one score, no false positives",
    excerpt: "Inside CAR-1's hybrid re-ranking layer. Why semantic similarity isn&apos;t enough, and what we add on top of it to filter noise from production retrieval.",
    author: "Daniel Park",
    slug: "#",
  },
  {
    category: "Engineering",
    date: "2026-04-08",
    readTime: "6 min",
    title: "Why we don't use ChromaDB or FAISS",
    excerpt: "We started with off-the-shelf vector stores. Three rewrites later, we built our own. Here's what broke and what we learned.",
    author: "Tomás Reyes",
    slug: "#",
  },
  {
    category: "Product",
    date: "2026-04-01",
    readTime: "5 min",
    title: "Introducing VexaAgent — production agents you can actually trust",
    excerpt: "Today we&apos;re opening the private beta of VexaAgent, an agent runtime built on ContextAPI, DataAPI, and Vexa-1.",
    author: "Maya Iyer",
    slug: "#",
  },
  {
    category: "Research",
    date: "2026-03-21",
    readTime: "10 min",
    title: "PromptIR: a typed intermediate representation for prompts",
    excerpt: "Treating prompts like a compiler input. How typed blocks let us optimise without losing intent — and why every block has its own compression strategy.",
    author: "Asha Krishnan",
    slug: "#",
  },
  {
    category: "Engineering",
    date: "2026-03-14",
    readTime: "7 min",
    title: "Sub-5ms inference on CPU — STAN's deployment story",
    excerpt: "How we got an RL policy network running fast enough that no one notices it&apos;s there. ONNX runtime, quantization, and the bottleneck nobody talks about.",
    author: "Daniel Park",
    slug: "#",
  },
  {
    category: "Customer",
    date: "2026-03-07",
    readTime: "4 min",
    title: "How Northwind cut their LLM bill by 47% in three weeks",
    excerpt: "A short customer story about replacing four separate vendors with Cosavu — and what they did with the saved budget.",
    author: "Ben Hartley",
    slug: "#",
  },
]

const categories = ["All", "Engineering", "Research", "Product", "Customer"]

function formatDate(d: string) {
  const date = new Date(d)
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
}

export default function BlogPage() {
  return (
    <div className="w-full bg-background">

      {/* ── Hero ── */}
      <section className="mx-auto w-full max-w-7xl px-12 pt-32 pb-20">
        <div className="max-w-2xl space-y-10">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Blog</p>
          <h1 className="font-mono text-5xl font-normal leading-[1.1] tracking-tight text-foreground">
            Notes from the<br />
            <span className="bg-blue-600 text-white px-2 py-1">context layer</span>.
          </h1>
          <p className="font-mono text-sm leading-loose text-muted-foreground max-w-md">
            Engineering posts, research notes, and customer stories. Published when there&apos;s something worth saying — never on a content calendar.
          </p>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="mx-auto w-full max-w-7xl px-12 pb-12">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((c, i) => (
            <button
              key={c}
              className={`font-mono text-xs px-3 py-2 border transition-colors duration-150 ${
                i === 0 ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/40"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* ── Featured post ── */}
      <section className="mx-auto w-full max-w-7xl px-12 pb-24">
        <Link
          href={featured.slug}
          className="group block border border-border bg-background hover:bg-foreground/3 transition-colors duration-150"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-0">
            <div className="aspect-[16/10] lg:aspect-auto bg-foreground/5 border-b lg:border-b-0 lg:border-r border-border flex items-center justify-center">
              <span className="font-mono text-xs text-muted-foreground/40">[ featured cover ]</span>
            </div>
            <div className="p-12 lg:p-16 flex flex-col gap-8">
              <div className="flex items-center gap-4">
                <span className="font-mono text-[9px] uppercase tracking-widest px-2 py-1 border border-blue-200 text-blue-600">{featured.category}</span>
                <span className="font-mono text-[11px] text-muted-foreground">Featured</span>
              </div>
              <h2 className="font-mono text-2xl lg:text-3xl font-normal text-foreground leading-snug group-hover:text-foreground">
                {featured.title}
              </h2>
              <p className="font-mono text-sm text-muted-foreground leading-loose">{featured.excerpt}</p>
              <div className="flex items-center gap-4 mt-auto pt-4">
                <div className="size-8 border border-border bg-foreground/5 shrink-0" />
                <div>
                  <p className="font-mono text-xs text-foreground">{featured.author}</p>
                  <p className="font-mono text-[11px] text-muted-foreground">{formatDate(featured.date)} · {featured.readTime}</p>
                </div>
              </div>
            </div>
          </div>
        </Link>
      </section>

      {/* ── Recent posts ── */}
      <section className="mx-auto w-full max-w-7xl px-12 pb-24">
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-10">Recent posts</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {posts.map((p) => (
            <Link
              key={p.title}
              href={p.slug}
              className="group flex flex-col border border-border bg-background p-8 hover:bg-foreground/3 transition-colors duration-150"
            >
              <div className="aspect-[16/10] bg-foreground/5 border border-border mb-8 flex items-center justify-center">
                <span className="font-mono text-[10px] text-muted-foreground/40">[ cover ]</span>
              </div>

              <span className="font-mono text-[9px] uppercase tracking-widest text-blue-600 mb-3">{p.category}</span>

              <h3 className="font-mono text-base font-normal text-foreground leading-snug group-hover:text-foreground mb-4">
                {p.title}
              </h3>

              <p className="font-mono text-[12px] text-muted-foreground leading-relaxed mb-8 line-clamp-3">{p.excerpt}</p>

              <div className="mt-auto flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                <span>{p.author}</span>
                <span>{formatDate(p.date)} · {p.readTime}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Newsletter ── */}
      <section className="mx-auto w-full max-w-7xl px-12 py-32">
        <div className="border border-border p-16 lg:p-20 grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr] items-center">
          <div className="space-y-6">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Newsletter</p>
            <h2 className="font-mono text-3xl font-normal text-foreground leading-[1.15]">
              Get new posts<br /><span className="bg-blue-600 text-white px-2 py-1">in your inbox</span>.
            </h2>
            <p className="font-mono text-sm text-muted-foreground leading-loose max-w-md">
              One email per month. Engineering deep-dives, new product announcements, the occasional research note. Never marketing.
            </p>
          </div>
          <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="you@company.com"
              className="border border-border bg-background px-4 py-3 font-mono text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-foreground transition-colors duration-150"
            />
            <Button size="sm" type="submit">Subscribe</Button>
            <p className="font-mono text-[11px] text-muted-foreground mt-2">Unsubscribe anytime. We don&apos;t share your email.</p>
          </form>
        </div>
      </section>

    </div>
  )
}
