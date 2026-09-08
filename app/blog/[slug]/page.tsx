import Link from "next/link"
import { notFound } from "next/navigation"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { Button } from "@/components/ui/button"
import { getOtherPosts, getPost, posts } from "@/lib/blog-posts"

export function generateStaticParams() {
  return posts.filter((p) => !p.customPage).map((p) => ({ slug: p.slug }))
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const related = getOtherPosts(post.slug, 3)

  return (
    <div className="w-full bg-background">

      {/* ── Header ── */}
      <section className="mx-auto w-full max-w-4xl px-6 lg:px-12 pt-24 lg:pt-32 pb-12">
        <div className="space-y-8">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            <Link href="/blog" className="hover:text-foreground transition-colors">← Blog</Link>
            <span className="mx-2 opacity-30">/</span>
            <span className="text-[#3EFFFC]">{post.category}</span>
          </p>

          <h1 className="font-mono text-4xl sm:text-5xl font-normal leading-[1.1] tracking-tight text-foreground">
            {post.title}
          </h1>

          <p className="font-mono text-base leading-loose text-muted-foreground max-w-2xl">
            {post.excerpt}
          </p>

          <div className="flex items-center gap-4 pt-2">
            <div className="size-10 border border-border bg-foreground/5 shrink-0" />
            <div>
              <p className="font-mono text-sm text-foreground">{post.author}</p>
              <p className="font-mono text-[11px] text-muted-foreground mt-0.5">
                {formatDate(post.date)} · {post.readTime}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Cover placeholder ── */}
      <section className="mx-auto w-full max-w-4xl px-6 lg:px-12 mb-16">
        <div className="aspect-[16/8] border border-border bg-foreground/5 flex items-center justify-center">
          <span className="font-mono text-xs text-muted-foreground/40">[ cover image ]</span>
        </div>
      </section>

      {/* ── Body ── */}
      <article className="mx-auto w-full max-w-2xl px-6 lg:px-12 pb-20 lg:pb-32 font-mono">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h1: ({ children }) => (
              <h1 className="font-mono text-3xl font-normal text-foreground tracking-tight mt-16 mb-6 leading-snug">
                {children}
              </h1>
            ),
            h2: ({ children }) => (
              <h2 className="font-mono text-2xl font-normal text-foreground tracking-tight mt-14 mb-5 leading-snug">
                {children}
              </h2>
            ),
            h3: ({ children }) => (
              <h3 className="font-mono text-lg font-semibold text-foreground mt-10 mb-4">
                {children}
              </h3>
            ),
            p: ({ children }) => (
              <p className="font-mono text-[15px] leading-loose text-muted-foreground my-6">
                {children}
              </p>
            ),
            ul: ({ children }) => (
              <ul className="my-6 space-y-3">{children}</ul>
            ),
            ol: ({ children }) => (
              <ol className="my-6 space-y-3 list-decimal list-inside font-mono text-[15px] leading-loose text-muted-foreground">
                {children}
              </ol>
            ),
            li: ({ children }) => (
              <li className="flex items-start gap-3 font-mono text-[15px] leading-loose text-muted-foreground">
                <span className="text-foreground shrink-0 mt-1">›</span>
                <span className="flex-1">{children}</span>
              </li>
            ),
            strong: ({ children }) => (
              <strong className="text-foreground font-semibold">{children}</strong>
            ),
            em: ({ children }) => (
              <em className="text-foreground italic">{children}</em>
            ),
            a: ({ href, children }) => (
              <a href={href ?? "#"} className="text-foreground underline underline-offset-4 hover:text-[#3EFFFC] transition-colors">
                {children}
              </a>
            ),
            code: ({ children, ...props }) => {
              // inline code (no language)
              const isInline = !("data-language" in props) && typeof children === "string" && !children.includes("\n")
              if (isInline) {
                return (
                  <code className="px-1.5 py-0.5 bg-foreground/5 border border-border text-foreground text-[13px] font-mono">
                    {children}
                  </code>
                )
              }
              return <code className="text-foreground font-mono">{children}</code>
            },
            pre: ({ children }) => (
              <pre className="border border-border bg-foreground/3 p-5 my-6 overflow-x-auto font-mono text-xs leading-relaxed text-foreground">
                {children}
              </pre>
            ),
            blockquote: ({ children }) => (
              <blockquote className="border-l-2 border-[#3EFFFC] bg-[#3EFFFC]/5 px-6 py-4 my-6 font-mono text-sm leading-loose text-foreground">
                {children}
              </blockquote>
            ),
            hr: () => <hr className="border-t border-border my-12" />,
          }}
        >
          {post.content}
        </ReactMarkdown>

        {/* ── Author footer ── */}
        <div className="mt-20 pt-10 border-t border-border flex items-center justify-between gap-6 flex-wrap">
          <div className="flex items-center gap-4">
            <div className="size-12 border border-border bg-foreground/5 shrink-0" />
            <div>
              <p className="font-mono text-sm font-semibold text-foreground">{post.author}</p>
              <p className="font-mono text-[11px] text-muted-foreground mt-1">
                {formatDate(post.date)} · {post.readTime}
              </p>
            </div>
          </div>
          <Button size="sm" variant="outline" asChild>
            <Link href="/blog">More posts →</Link>
          </Button>
        </div>
      </article>

      {/* ── Related posts ── */}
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
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#3EFFFC] mb-3">{p.category}</span>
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

      {/* ── CTA ── */}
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
