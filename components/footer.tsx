import Link from "next/link"
import Image from "next/image"

const sections = [
  {
    title: "Products",
    links: [
      { label: "ContextAPI", href: "/products/contextapi" },
      { label: "DataAPI", href: "/products/dataapi" },
      { label: "VexaAgent", href: "/products/vexaagent" },
      { label: "Enterprise", href: "/enterprise" },
      { label: "Docs", href: "/docs" },
      { label: "Status", href: "#" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Follow",
    links: [
      { label: "GitHub", href: "https://github.com/Cosavu" },
      { label: "X", href: "https://x.com/cosavu_com" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Blog", href: "/blog" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-10 px-6 lg:px-12 py-16 md:grid-cols-5">
        {/* Brand */}
        <div className="col-span-2 flex flex-col gap-3 md:col-span-2">
          <Link href="/" className="flex items-center gap-2 text-base font-semibold tracking-tight text-foreground">
            <Image src="/cosavu.svg" alt="Cosavu" width={28} height={28} className="dark:invert" />
            Cosavu
          </Link>
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()}</p>
        </div>

        {/* Link columns */}
        {sections.map((section) => (
          <div key={section.title} className="flex flex-col gap-3">
            <h3 className="text-xs font-semibold text-foreground">{section.title}</h3>
            <ul className="flex flex-col gap-2">
              {section.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  )
}
