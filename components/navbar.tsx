import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

const navLinks = [
  { label: "Products", href: "/products" },
  { label: "Docs", href: "/docs" },
  { label: "Pricing", href: "/pricing" },
  { label: "Enterprise", href: "/enterprise" },
  { label: "Contact", href: "/contact" },
]

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-12">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground">
          <Image src="/cosavu.svg" alt="Cosavu" width={24} height={24} priority />
          Cosavu
        </Link>

        {/* Nav links */}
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

        {/* CTA buttons + theme toggle */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" asChild>
            <a href="https://console.cosavu.com">Try ContextAPI</a>
          </Button>
          <Button size="sm" asChild>
            <a href="https://calendly.com/cosavu/30min" target="_blank" rel="noopener noreferrer">Book demo</a>
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
