import { readFile } from "fs/promises"
import path from "path"
import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { getOtherPosts, getPost } from "@/lib/blog-posts"
import { FigThemeSync } from "./fig-theme"
import "./pixel-tax.css"

const SLUG = "the-pixel-tax"

export const metadata: Metadata = {
  title: "The Pixel Tax",
  description:
    "GPT-6 Astra made the screen a universal interface. The bottleneck is no longer connectivity — it is deciding which context deserves compute.",
  openGraph: {
    title: "The Pixel Tax — Computer-Use Agents Are Rewriting the Enterprise AI Stack",
    description:
      "GPT-6 Astra made the screen a universal interface. The bottleneck is no longer connectivity — it is deciding which context deserves compute.",
    type: "article",
    images: ["/blog/the-pixel-tax/fig2_token_physics.png"],
  },
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
}

export default async function PixelTaxPage() {
  const post = getPost(SLUG)
  if (!post) throw new Error("Pixel Tax post is missing from blog-posts")

  const html = await readFile(path.join(process.cwd(), "app/blog/the-pixel-tax/content.html"), "utf8")
  const related = getOtherPosts(SLUG, 3)

  return (
    <div className="pixel-tax-page w-full bg-background">
      <FigThemeSync />
      <div className="mx-auto w-full max-w-5xl px-6 pt-24 lg:pt-32 pb-20 lg:pb-28">
        <header className="pb-12 mb-12 border-b border-border">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-8">
            <Link href="/blog" className="hover:text-foreground transition-colors">← Blog</Link>
            <span className="mx-2 opacity-30">/</span>
            <span className="pt-accent font-semibold">{post.category}</span>
          </p>

          <h1
            className="text-[2.35rem] sm:text-5xl font-semibold leading-[1.08] tracking-tight text-foreground"
            style={{ fontFamily: "var(--font-heading), sans-serif" }}
          >
            {post.title}
          </h1>

          <p
            className="mt-6 text-[17px] sm:text-lg leading-relaxed text-muted-foreground"
            style={{ fontFamily: "var(--font-heading), sans-serif" }}
          >
            {post.excerpt}
          </p>

          <p className="mt-8 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            {post.author}
            <span className="mx-2 opacity-30">·</span>
            {formatDate(post.date)}
            <span className="mx-2 opacity-30">·</span>
            {post.readTime}
          </p>
        </header>

        <article
          className="pixel-tax"
          dangerouslySetInnerHTML={{ __html: html }}
        />

        <div className="mt-16 pt-8 border-t border-border flex items-center justify-between gap-6 flex-wrap">
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            {post.author}
            <span className="mx-2 opacity-30">·</span>
            {formatDate(post.date)}
          </p>
          <Button size="sm" variant="outline" asChild>
            <Link href="/blog">More posts →</Link>
          </Button>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 pb-20 lg:pb-32">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-10">Keep reading</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {related.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group flex flex-col border border-border bg-background p-8 hover:bg-foreground/3 transition-colors duration-150"
              >
                <span className="pt-accent font-mono text-[9px] uppercase tracking-widest font-semibold mb-3">{p.category}</span>
                <h3 className="font-mono text-base font-normal text-foreground leading-snug mb-4">{p.title}</h3>
                <p className="font-mono text-[12px] text-muted-foreground leading-relaxed mb-6 line-clamp-3">{p.excerpt}</p>
                <div className="mt-auto flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                  <span>{p.author}</span>
                  <span>{p.readTime}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 pb-20 lg:pb-32">
        <div className="border border-border p-8 sm:p-12 lg:p-16 xl:p-20 flex flex-col items-center gap-6 text-center">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Stay in the loop</p>
          <h2 className="font-mono text-3xl font-normal text-foreground leading-[1.15]">
            New posts straight to your inbox.
          </h2>
          <p className="font-mono text-sm text-muted-foreground max-w-sm leading-loose">
            One email per month. Engineering deep-dives, new product announcements, the occasional research note.
          </p>
          <Button size="sm" variant="outline" asChild>
            <Link href="/blog">Subscribe →</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
