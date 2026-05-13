"use client"

import { useState } from "react"
import { highlight, type Lang } from "@/lib/highlight"

type Sample = { lang: Lang; label: string; code: string }

export function CodeTabs({ samples }: { samples: Sample[] }) {
  const [active, setActive] = useState(0)
  const [copied, setCopied] = useState(false)

  const current = samples[active]

  function copy() {
    navigator.clipboard.writeText(current.code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="border border-border bg-background my-6">
      <div className="flex items-center border-b border-border">
        {samples.map((s, i) => (
          <button
            key={s.label}
            onClick={() => setActive(i)}
            className={`px-4 py-2.5 font-mono text-xs transition-colors ${
              active === i
                ? "text-foreground border-b-2 border-foreground -mb-px"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {s.label}
          </button>
        ))}
        <button
          onClick={copy}
          className="ml-auto px-4 py-2.5 font-mono text-[10px] uppercase tracking-wide text-muted-foreground hover:text-foreground transition-colors"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <div className="overflow-auto p-5">
        <pre
          className="font-mono text-xs leading-relaxed text-foreground"
          dangerouslySetInnerHTML={{ __html: highlight(current.code, current.lang) }}
        />
      </div>
    </div>
  )
}

export function CodeBlock({ code, lang = "ts" }: { code: string; lang?: Lang }) {
  const [copied, setCopied] = useState(false)

  function copy() {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="border border-border bg-background my-6 relative group">
      <button
        onClick={copy}
        className="absolute top-3 right-3 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-muted-foreground hover:text-foreground border border-border bg-background opacity-0 group-hover:opacity-100 transition-opacity"
      >
        {copied ? "Copied!" : "Copy"}
      </button>
      <pre
        className="font-mono text-xs leading-relaxed text-foreground overflow-auto p-5"
        dangerouslySetInnerHTML={{ __html: highlight(code, lang) }}
      />
    </div>
  )
}
