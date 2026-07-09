import Link from "next/link"
import { Button } from "@/components/ui/button"

const benefits = [
  {
    n: "01",
    title: "Equity that matters",
    body: "Meaningful early-stage equity with a 10-year exercise window. We don&apos;t want anyone trapped in a job because of vesting math.",
  },
  {
    n: "02",
    title: "Top-of-market salary",
    body: "Cash + equity benchmarked to the 90th percentile of comparable AI infrastructure companies. We pay you to do your best work.",
  },
  {
    n: "03",
    title: "Remote-first, hub-friendly",
    body: "Work from wherever you do your best thinking. Hubs in San Francisco and Bangalore for those who want an office. Quarterly all-team offsites.",
  },
  {
    n: "04",
    title: "Fully covered health",
    body: "Premium medical, dental, and vision for you and your dependents — fully paid by the company. Mental health support included.",
  },
  {
    n: "05",
    title: "Unlimited PTO with a floor",
    body: "Take what you need. We require a four-week minimum because rest is how good engineers stay good engineers.",
  },
  {
    n: "06",
    title: "Learning budget",
    body: "$3,000 per year for books, courses, conferences, hardware — anything that makes you better at your craft. No approvals needed.",
  },
]

const roles = [
  {
    team: "Research",
    title: "Research Engineer — Reinforcement Learning",
    location: "San Francisco · Bangalore · Remote",
    type: "Full-time",
  },
  {
    team: "Research",
    title: "Research Scientist — Retrieval Systems",
    location: "San Francisco · Remote",
    type: "Full-time",
  },
  {
    team: "Engineering",
    title: "Senior Distributed Systems Engineer",
    location: "Remote",
    type: "Full-time",
  },
  {
    team: "Engineering",
    title: "Staff Software Engineer — Inference Infrastructure",
    location: "San Francisco · Bangalore",
    type: "Full-time",
  },
  {
    team: "Engineering",
    title: "Frontend Engineer — Developer Experience",
    location: "Remote",
    type: "Full-time",
  },
  {
    team: "Engineering",
    title: "Site Reliability Engineer",
    location: "Bangalore · Remote",
    type: "Full-time",
  },
  {
    team: "Product",
    title: "Product Manager — Enterprise",
    location: "San Francisco",
    type: "Full-time",
  },
  {
    team: "Design",
    title: "Senior Product Designer",
    location: "Remote",
    type: "Full-time",
  },
  {
    team: "Go-to-market",
    title: "Account Executive — Enterprise",
    location: "San Francisco · New York",
    type: "Full-time",
  },
  {
    team: "Go-to-market",
    title: "Solutions Engineer",
    location: "Remote (US/EU)",
    type: "Full-time",
  },
  {
    team: "Operations",
    title: "Founding Recruiter",
    location: "San Francisco",
    type: "Full-time",
  },
]

const teams = ["All", "Research", "Engineering", "Product", "Design", "Go-to-market", "Operations"]

const process = [
  { n: "01", label: "Apply", desc: "Send a CV and a short note. We read every application." },
  { n: "02", label: "Intro call", desc: "30 minutes with the hiring manager. Mutual sniff test." },
  { n: "03", label: "Technical loop", desc: "Real problems from real work. No leetcode, no whiteboard puzzles." },
  { n: "04", label: "Team interviews", desc: "Meet the people you&apos;d work with day to day." },
  { n: "05", label: "Offer", desc: "Decision within five business days. Always." },
]

export default function CareersPage() {
  return (
    <div className="w-full bg-background">

      {/* ── Hero ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 pt-24 lg:pt-40 pb-20 lg:pb-32">
        <div className="max-w-3xl space-y-12">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Careers</p>
          <h1 className="font-mono text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.05] tracking-tight text-foreground">
            Build the<br />
            <span className="bg-[#3EFFFC] text-black px-2 py-0.5">infrastructure</span><br />
            every AI app needs.
          </h1>
          <p className="font-mono text-base leading-loose text-muted-foreground max-w-md">
            We&apos;re a small team building the context intelligence infrastructure that powers every production LLM. If you want to work on hard problems with people who care about shipping — we&apos;d like to hear from you.
          </p>
          <div className="flex flex-wrap gap-3 pt-4">
            <Button size="sm" asChild><Link href="#open-roles">See open roles</Link></Button>
            <Button size="sm" variant="outline" asChild><Link href="/about">Meet the team</Link></Button>
          </div>
        </div>
      </section>

      {/* ── Why work here ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="grid grid-cols-1 gap-20 lg:grid-cols-[1fr_1.6fr] items-start">
          <div className="space-y-5 lg:sticky lg:top-32">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Why Cosavu</p>
            <h2 className="font-mono text-3xl sm:text-4xl font-normal text-foreground leading-[1.15]">
              The kind of place<br />
              we wanted to <span className="bg-[#3EFFFC] text-black px-2 py-0.5">work at</span>.
            </h2>
            <p className="font-mono text-sm leading-loose text-muted-foreground max-w-sm">
              Small team. Big problems. No politics. Strong engineering culture that values judgment over process.
            </p>
          </div>
          <div className="space-y-3">
            {benefits.map((b) => (
              <div key={b.n} className="border border-border p-8 lg:p-10 hover:bg-foreground/3 transition-colors duration-150">
                <div className="grid grid-cols-1 lg:grid-cols-[80px_1fr] gap-5 lg:gap-10">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/60">{b.n}</p>
                  <div className="space-y-3 max-w-2xl">
                    <h3 className="font-mono text-lg font-semibold text-foreground">{b.title}</h3>
                    <p className="font-mono text-sm text-muted-foreground leading-loose">{b.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Open roles ── */}
      <section id="open-roles" className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="mb-16 max-w-xl space-y-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Open roles</p>
          <h2 className="font-mono text-3xl sm:text-4xl font-normal text-foreground leading-[1.15]">
            Currently hiring<br />
            <span className="bg-[#3EFFFC] text-black px-2 py-0.5">{roles.length} roles</span>.
          </h2>
        </div>

        {/* Team filter */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {teams.map((t, i) => (
            <button
              key={t}
              className={`font-mono text-xs px-3 py-2 border transition-colors duration-150 ${
                i === 0 ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/40"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Role list */}
        <div className="border border-border divide-y divide-border">
          {roles.map((role) => (
            <Link
              key={role.title}
              href="/contact"
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-8 py-7 hover:bg-foreground/3 transition-colors duration-150"
            >
              <div className="flex items-start gap-6">
                <span className="font-mono text-[9px] uppercase tracking-widest px-1.5 py-0.5 border border-border text-muted-foreground shrink-0 mt-1">{role.team}</span>
                <div>
                  <p className="font-mono text-sm font-semibold text-foreground">{role.title}</p>
                  <p className="font-mono text-[11px] text-muted-foreground mt-1.5">{role.location} · {role.type}</p>
                </div>
              </div>
              <span className="font-mono text-xs text-muted-foreground group-hover:text-foreground transition-colors shrink-0">
                Apply →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Process ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="mb-16 max-w-xl space-y-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Process</p>
          <h2 className="font-mono text-3xl sm:text-4xl font-normal text-foreground leading-[1.15]">
            How we<br /><span className="bg-[#3EFFFC] text-black px-2 py-0.5">interview</span>.
          </h2>
          <p className="font-mono text-sm text-muted-foreground leading-loose">
            Five steps. Two to three weeks total. No surprise stages. We tell you the whole loop on the first call.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {process.map((p) => (
            <div key={p.n} className="border border-border p-6 hover:bg-foreground/3 transition-colors duration-150">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#3EFFFC] mb-4">{p.n}</p>
              <p className="font-mono text-sm font-semibold text-foreground">{p.label}</p>
              <p className="font-mono text-[11px] text-muted-foreground mt-3 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Don't see your role ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="border border-border p-8 sm:p-12 lg:p-16 xl:p-20 flex flex-col items-center gap-8 text-center">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">No matching role?</p>
          <h2 className="font-mono text-3xl font-normal text-foreground leading-[1.15]">
            We&apos;re always looking for<br />
            <span className="bg-[#3EFFFC] text-black px-2 py-0.5">exceptional people</span>.
          </h2>
          <p className="font-mono text-sm text-muted-foreground max-w-sm leading-loose">
            If you don&apos;t see your role listed but think you&apos;d be a great fit — write to us anyway. We hire ahead of need when the right person turns up.
          </p>
          <div className="flex flex-wrap gap-3 mt-2">
            <Button size="sm" asChild><Link href="/contact">Send a note</Link></Button>
            <Button size="sm" variant="outline" asChild><Link href="/about">Learn about us</Link></Button>
          </div>
        </div>
      </section>

    </div>
  )
}
