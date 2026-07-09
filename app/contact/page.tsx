"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

type Topic = "sales" | "support" | "press" | "general"

const topics: { id: Topic; label: string; desc: string }[] = [
  { id: "sales", label: "Sales", desc: "Pricing, contracts, enterprise deployment" },
  { id: "support", label: "Support", desc: "Production issues, integration help, bug reports" },
  { id: "press", label: "Press", desc: "Media inquiries, partnerships, speaking" },
  { id: "general", label: "General", desc: "Anything else — we read every message" },
]

export default function ContactPage() {
  const [topic, setTopic] = useState<Topic>("sales")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [company, setCompany] = useState("")
  const [message, setMessage] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (submitting || !email || !message) return
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 800)
  }

  return (
    <div className="w-full bg-background">

      {/* ── Hero ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 pt-24 lg:pt-32 pb-16">
        <div className="max-w-2xl space-y-8">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Contact</p>
          <h1 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.1] tracking-tight text-foreground">
            Let&apos;s talk about <span className="bg-[#3EFFFC] text-black px-2 py-0.5">your stack</span>.
          </h1>
          <p className="font-mono text-sm leading-relaxed text-muted-foreground max-w-md">
            Real humans respond — usually within a business day. Pick a topic below or email us directly.
          </p>
        </div>
      </section>

      {/* ── Form + sidebar ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 pb-20 lg:pb-32">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.6fr_1fr] items-start">

          {/* ── Form ── */}
          <div className="border border-border bg-background">
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center p-16 gap-4">
                <span className="font-mono text-2xl text-[#3EFFFC]">✓</span>
                <h2 className="font-mono text-2xl font-normal text-foreground">Message received.</h2>
                <p className="font-mono text-sm text-muted-foreground max-w-sm">
                  We&apos;ll get back to you within one business day. Until then — feel free to explore the docs.
                </p>
                <div className="flex flex-wrap gap-3 mt-4">
                  <Button size="sm" variant="outline" asChild><Link href="/products">Browse products</Link></Button>
                  <Button size="sm" variant="ghost" onClick={() => { setSubmitted(false); setName(""); setEmail(""); setCompany(""); setMessage("") }}>
                    Send another
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col">

                {/* Topic selector */}
                <div className="border-b border-border p-6">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-4">What can we help with?</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {topics.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTopic(t.id)}
                        className={`text-left px-3 py-2.5 border transition-colors duration-150 ${
                          topic === t.id
                            ? "border-foreground bg-foreground/3"
                            : "border-border hover:border-foreground/40"
                        }`}
                      >
                        <p className={`font-mono text-xs font-semibold ${topic === t.id ? "text-foreground" : "text-muted-foreground"}`}>
                          {t.label}
                        </p>
                      </button>
                    ))}
                  </div>
                  <p className="font-mono text-[11px] text-muted-foreground mt-3">
                    {topics.find((t) => t.id === topic)?.desc}
                  </p>
                </div>

                {/* Form fields */}
                <div className="p-6 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field label="Name" value={name} onChange={setName} placeholder="Sarah Chen" />
                    <Field label="Email" value={email} onChange={setEmail} placeholder="sarah@company.com" type="email" required />
                  </div>
                  <Field label="Company" value={company} onChange={setCompany} placeholder="Acme Inc." />

                  <div>
                    <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      rows={6}
                      placeholder="Tell us about what you're building, where you're stuck, or what you need…"
                      className="mt-2 w-full border border-border bg-background p-3 font-mono text-xs text-foreground outline-none placeholder:text-muted-foreground focus:border-foreground transition-colors duration-150 resize-none"
                    />
                  </div>
                </div>

                {/* Submit bar */}
                <div className="border-t border-border p-6 flex items-center justify-between gap-4">
                  <p className="font-mono text-[11px] text-muted-foreground">
                    By submitting, you agree to our <Link href="#" className="text-foreground hover:underline">privacy policy</Link>.
                  </p>
                  <Button size="sm" type="submit" disabled={submitting || !email || !message}>
                    {submitting ? "Sending…" : "Send message"}
                  </Button>
                </div>

              </form>
            )}
          </div>

          {/* ── Sidebar ── */}
          <div className="space-y-3">
            <ChannelCard
              eyebrow="Email"
              title="support@cosavu.com"
              body="Sales, support, partnerships, anything else — all roads lead here."
              href="mailto:support@cosavu.com"
              cta="Send email"
            />
          </div>

        </div>
      </section>

    </div>
  )
}

// ─── Subcomponents ────────────────────────────────────────────────────────────

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder: string
  type?: string
  required?: boolean
}) {
  return (
    <div>
      <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="mt-2 w-full border border-border bg-background px-3 py-2.5 font-mono text-xs text-foreground outline-none placeholder:text-muted-foreground focus:border-foreground transition-colors duration-150"
      />
    </div>
  )
}

function ChannelCard({
  eyebrow,
  title,
  body,
  href,
  cta,
}: {
  eyebrow: string
  title: string
  body: string
  href: string
  cta: string
}) {
  return (
    <div className="border border-border p-5 hover:bg-foreground/3 transition-colors duration-150">
      <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{eyebrow}</p>
      <p className="font-mono text-sm font-semibold text-foreground mt-2">{title}</p>
      <p className="font-mono text-[11px] text-muted-foreground mt-2 leading-relaxed">{body}</p>
      <Link href={href} className="font-mono text-[11px] text-foreground hover:underline mt-3 inline-block">
        {cta} →
      </Link>
    </div>
  )
}
