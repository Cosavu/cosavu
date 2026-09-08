"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { posts } from "@/lib/blog-posts"

const categories = ["All", "Engineering", "Research", "Product", "Customer"]

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
}

export default function BlogPage() {
  const featured = posts.find((p) => p.featured) ?? posts[0]
  const rest = posts.filter((p) => p.slug !== featured.slug)

  return (
    <div className="w-full bg-background">

      {/* ── Hero ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 pt-24 lg:pt-32 pb-20">
        <div className="max-w-2xl space-y-10">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Blog</p>
          <h1 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.1] tracking-tight text-foreground">
            Notes from the<br />
            <span className="bg-[#3EFFFC] text-black px-2 py-0.5">infrastructure</span>.
          </h1>
          <p className="font-mono text-sm leading-loose text-muted-foreground max-w-md">
            Engineering posts, research notes, and customer stories. Published when there&apos;s something worth saying — never on a content calendar.
          </p>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 pb-12">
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
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 pb-24">
        <Link
          href={`/blog/${featured.slug}`}
          className="group block border border-border bg-background hover:bg-foreground/3 transition-colors duration-150"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-0">
            <div className="relative aspect-[16/10] lg:min-h-full bg-[#07100F] border-b lg:border-b-0 lg:border-r border-border overflow-hidden">
              {featured.coverImage ? (
                <Image
                  src={featured.coverImage}
                  alt={featured.title}
                  fill
                  className="object-contain object-center"
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  priority
                />
              ) : (
                <div className="flex h-full min-h-[220px] items-center justify-center">
                  <span className="font-mono text-xs text-muted-foreground/40">[ featured cover ]</span>
                </div>
              )}
            </div>
            <div className="p-6 sm:p-8 lg:p-12 xl:p-16 flex flex-col gap-8">
              <div className="flex items-center gap-4">
                <span className="font-mono text-[9px] uppercase tracking-widest px-2 py-1 border border-teal-700/35 text-teal-800 dark:border-[#3EFFFC]/40 dark:text-[#3EFFFC]">{featured.category}</span>
                <span className="font-mono text-[11px] text-muted-foreground">Featured</span>
              </div>
              <h2 className="font-mono text-2xl lg:text-3xl font-normal text-foreground leading-snug group-hover:text-foreground">
                {featured.title}
              </h2>
              <p className="font-mono text-sm text-muted-foreground leading-loose">{featured.excerpt}</p>
              <div className="flex items-center gap-4 mt-auto pt-4">
                <div className="size-8 border border-border bg-foreground/5 shrink-0 flex items-center justify-center">
                  <Image
                    src="/cosavu.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="dark:invert"
                  />
                </div>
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
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 pb-24">
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-10">Recent posts</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {rest.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="group flex flex-col border border-border bg-background p-8 hover:bg-foreground/3 transition-colors duration-150"
            >
              <div className="relative aspect-[16/10] bg-[#07100F] border border-border mb-8 overflow-hidden">
                {p.coverImage ? (
                  <Image
                    src={p.coverImage}
                    alt={p.title}
                    fill
                    className="object-contain object-center"
                    sizes="(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-foreground/5">
                    <span className="font-mono text-[10px] text-muted-foreground/40">[ cover ]</span>
                  </div>
                )}
              </div>

              <span className="font-mono text-[9px] uppercase tracking-widest text-teal-800 dark:text-[#3EFFFC] mb-3">{p.category}</span>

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
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="border border-border p-8 sm:p-12 lg:p-16 xl:p-20 grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr] items-center">
          <div className="space-y-6">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Newsletter</p>
            <h2 className="font-mono text-3xl font-normal text-foreground leading-[1.15]">
              Get new posts<br /><span className="bg-[#3EFFFC] text-black px-2 py-0.5">in your inbox</span>.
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
