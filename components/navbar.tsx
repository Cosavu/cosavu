"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

const navLinks = [
  { label: "Products", href: "/products" },
  { label: "Docs", href: "/docs" },
  { label: "Blog", href: "/blog" },
  { label: "Pricing", href: "/pricing" },
  { label: "Enterprise", href: "/enterprise" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6 lg:px-12">
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground"
        >
          <Image src="/cosavu.svg" alt="Cosavu" width={24} height={24} priority className="dark:invert" />
          Cosavu
        </Link>

        {/* Desktop nav links */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTAs + theme toggle */}
        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" size="sm" asChild>
            <a href="https://calendly.com/cosavu/30min" target="_blank" rel="noopener noreferrer">Try ContextAPI</a>
          </Button>
          <Button size="sm" asChild>
            <a href="https://calendly.com/cosavu/30min" target="_blank" rel="noopener noreferrer">Book demo</a>
          </Button>
          <ThemeToggle />
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex size-9 items-center justify-center border border-border text-foreground hover:bg-foreground/5 transition-colors"
          >
            {open ? (
              // Close icon (X)
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2 2 L12 12 M12 2 L2 12" />
              </svg>
            ) : (
              // Hamburger
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M1 3 L13 3 M1 7 L13 7 M1 11 L13 11" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu sheet */}
      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="flex flex-col px-6 py-4 gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 font-mono text-sm text-foreground hover:text-blue-600 transition-colors border-b border-border last:border-b-0"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-2 px-6 pb-6 pt-2">
            <Button size="sm" variant="outline" asChild>
              <a
                href="https://calendly.com/cosavu/30min"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
              >
                Try ContextAPI
              </a>
            </Button>
            <Button size="sm" asChild>
              <a
                href="https://calendly.com/cosavu/30min"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
              >
                Book demo
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
