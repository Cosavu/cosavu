"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

type NavLink = { label: string; href: string }
type NavSection = { section: string; links: NavLink[] }

const nav: NavSection[] = [
  {
    section: "Getting started",
    links: [
      { label: "Quickstart", href: "/docs" },
      { label: "Installation", href: "/docs/installation" },
      { label: "Authentication", href: "/docs/authentication" },
    ],
  },
  {
    section: "ContextAPI",
    links: [
      { label: "Overview", href: "/docs/contextapi" },
      { label: "Optimize endpoint", href: "/docs/contextapi#optimize" },
      { label: "Parse endpoint", href: "/docs/contextapi#parse" },
    ],
  },
  {
    section: "DataAPI",
    links: [
      { label: "Overview", href: "/docs/dataapi" },
      { label: "Query endpoint", href: "/docs/dataapi#query" },
      { label: "Ingest endpoint", href: "/docs/dataapi#ingest" },
      { label: "Retrieval tiers", href: "/docs/dataapi#tiers" },
    ],
  },
  {
    section: "VexaAgent",
    links: [
      { label: "Overview", href: "/docs/vexaagent" },
    ],
  },
  {
    section: "Reference",
    links: [
      { label: "Errors", href: "/docs/errors" },
      { label: "Rate limits", href: "/docs/rate-limits" },
      { label: "Changelog", href: "/docs/changelog" },
    ],
  },
]

export function DocsSidebar() {
  const pathname = usePathname()

  return (
    <aside className="lg:sticky lg:top-24 lg:self-start lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
      <nav className="space-y-10 font-mono text-xs">
        {nav.map((section) => (
          <div key={section.section}>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
              {section.section}
            </p>
            <ul className="space-y-0.5">
              {section.links.map((link) => {
                const baseHref = link.href.split("#")[0]
                const isActive = pathname === baseHref || (baseHref !== "/docs" && pathname.startsWith(baseHref))
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`block py-1.5 pl-4 -ml-px border-l transition-colors ${
                        isActive
                          ? "border-[#3EFFFC] text-foreground font-medium"
                          : "border-transparent text-muted-foreground hover:text-foreground hover:border-foreground/30"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  )
}
