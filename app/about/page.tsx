import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"

const profiles = [
  {
    name: "Arun Teja",
    role: "Co-founder",
    image: "/arun.png",
    imageSize: "w-28 h-28",
    fillImage: false,
    body: "Arun brings enterprise sales and GTM experience across security SaaS and BFSI. He has sold security products to Fortune 500 clients and helped scale revenue in the US market to a million within the first two quarters. At Cosavu, Arun shaped the original problem statement after seeing production AI bottlenecks across customer workflows, especially around context, cost, security, and latency.",
  },
  {
    name: "Thishyaketh",
    role: "Co-founder",
    image: "/thishyaketh.png",
    imageSize: "w-28 h-28",
    fillImage: true,
    body: "Thishyaketh founded TNSA and has worked deeply on pretraining LLMs, attention mechanisms, foundational models, and open-source AI systems. He is also a quantum researcher working across AI and mathematics. He built and open-sourced foundational LLM work, created the OpenArchX ML framework which received contributions from Google, and published research on attention mechanisms at NeurIPS and PNAS. After Arun shared the problem statement and the team validated it through multiple client conversations, Thishyaketh started the research and built STAN.",
  },
  {
    name: "Satya Komal",
    role: "Founding Investor",
    image: "/satya.png",
    imageSize: "w-28 h-28",
    fillImage: true,
    body: "Satya Komal is an investor and entrepreneur with over 20 years of experience in building and scaling technology ventures. He has invested in more than 15 startups, including a unicorn, and has cultivated a strong network across the IIT ecosystem and Silicon Valley. For Cosavu, Satya played a pivotal role in connecting the team with enterprise customers and enabling them to work on production-grade AI workflows through TNSA. He funded the early research that evolved into Cosavu and supported the development of STAN, with a strong focus on enterprise-grade security, compliance, and scalable deployment for large organizations.",
  },
]

export default function AboutPage() {
  return (
    <div className="w-full bg-background">

      {/* ── Hero: Vision ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 pt-24 lg:pt-40 pb-20 lg:pb-32">
        <div className="max-w-3xl space-y-12">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">About Cosavu</p>
          <h1 className="font-mono text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.05] tracking-tight text-foreground">
            Making AI more efficient<br />for companies,<br /><span className="bg-[#3EFFFC] text-black px-2 py-0.5">sustainable</span> for the world.
          </h1>
        </div>
      </section>

      {/* ── Vision ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="grid grid-cols-1 gap-20 lg:grid-cols-[1fr_1.6fr] items-start">
          <div className="space-y-5 lg:sticky lg:top-32">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Vision</p>
            <h2 className="font-mono text-3xl sm:text-4xl font-normal text-foreground leading-[1.15]">
              The cost of<br /><span className="bg-[#3EFFFC] text-black px-2 py-0.5">scale</span>.
            </h2>
          </div>
          <div className="space-y-8 font-mono text-sm leading-loose text-muted-foreground max-w-2xl">
            <p>
              One AI query — from prompt to output — can cost around $0.18 on average in enterprise workflows. ChatGPT alone is estimated to run over 2.5 billion queries per day. Even if each query uses only about 0.3 ml of water and a small amount of compute behind the scenes, at global scale the impact becomes massive.
            </p>
            <p>
              A daily AI conversation may look simple to the user, but underneath it, data centers are using electricity, compute, and fresh water to keep the system running.
            </p>
            <p>
              AI adoption is still early. If adoption grows from where it is today to much wider usage across enterprises, consumers, and governments, the world will need more data centers, more compute, more energy, and more water.
            </p>
            <p className="text-foreground">
              Cosavu was built with this problem in mind. Our vision is to make AI adoption more efficient at scale — by reducing unnecessary tokens, wasted inference, and repeated compute, we help companies use AI with less cost, less infrastructure pressure, and lower resource waste.
            </p>
          </div>
        </div>
      </section>

      {/* ── Mission: Our Story ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="grid grid-cols-1 gap-20 lg:grid-cols-[1fr_1.6fr] items-start">
          <div className="space-y-5 lg:sticky lg:top-32">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Mission</p>
            <h2 className="font-mono text-3xl sm:text-4xl font-normal text-foreground leading-[1.15]">
              From problem<br />to <span className="bg-[#3EFFFC] text-black px-2 py-0.5">infrastructure</span>.
            </h2>
          </div>
          <div className="space-y-8 font-mono text-sm leading-loose text-muted-foreground max-w-2xl">
            <p>
              The idea for Cosavu was introduced by Arun Teja in 2025. Arun met Thishyaketh in 2024 and was inspired by his journey — starting TNSA at the age of 13, building foundational LLMs, and working on AI service development. Arun later introduced Thishyaketh to Satya Komal, who had a strong enterprise client network and helped bring real AI development opportunities to TNSA.
            </p>
            <p>
              Arun and Thishyaketh started managing operations and working closely with enterprise AI projects. During this time, Arun was involved in customer success engineering and started noticing the same bottlenecks again and again in production AI workflows: context, data security, cost, and latency.
            </p>
            <p className="text-foreground">
              The demos worked. But production was different.
            </p>
            <p>
              When AI workflows touched real enterprise data, changing user needs, permissions, and business context, the systems became harder to scale. The problem was not just the model. It was the context around the model.
            </p>
            <p>
              Satya Komal then invested in starting deeper research around this problem. Arun and Thishyaketh began working on a solution at the architecture level, which eventually became STAN.
            </p>
            <p>
              After building STAN, the team continued validating it with enterprise workflows and customer conversations. The conclusion became clear: context control was not just a feature. It was infrastructure needed for enterprise AI to scale in production.
            </p>
            <p className="text-foreground">
              Cosavu was created from that realization. STAN and Cosavu were built with high-scale inference, token efficiency, compute cost, and production AI workflows in mind. The three of us identified this problem through real enterprise work, validated it with industry professionals, and then built Cosavu to solve it.
            </p>
          </div>
        </div>
      </section>

      {/* ── Profiles ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="mb-20 max-w-xl space-y-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Foundation Team</p>
          <h2 className="font-mono text-3xl sm:text-4xl font-normal text-foreground leading-[1.15]">
            The <span className="bg-[#3EFFFC] text-black px-2 py-0.5">foundation team</span> for Cosavu.
          </h2>
        </div>
        <div className="space-y-3">
          {profiles.map((p) => (
            <div key={p.name} className="border border-border p-6 sm:p-8 lg:p-10 xl:p-12 hover:bg-foreground/3 transition-colors duration-150">
              <div className="grid grid-cols-1 lg:grid-cols-[120px_1fr] gap-6 lg:gap-12">
                <div className="space-y-4">
                  <div className={`relative rounded-full overflow-hidden border border-border bg-muted ${p.imageSize}`}>
                    <Image src={p.image} alt={p.name} fill className={p.fillImage ? "object-cover" : "object-contain p-1"} />
                  </div>
                  <div>
                    <h3 className="font-mono text-xl font-normal text-foreground leading-snug">{p.name}</h3>
                    <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground/60 mt-1">{p.role}</p>
                  </div>
                </div>
                <p className="font-mono text-sm text-muted-foreground leading-loose max-w-2xl">{p.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Name Meaning ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="border border-border p-8 sm:p-12 lg:p-16 xl:p-20 flex flex-col gap-8">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">The name</p>
          <h2 className="font-mono text-3xl sm:text-4xl font-normal text-foreground leading-[1.15] max-w-2xl">
            What does<br /><span className="bg-[#3EFFFC] text-black px-2 py-0.5">Cosavu</span> mean?
          </h2>
          <div className="space-y-4 font-mono text-sm leading-loose text-muted-foreground max-w-2xl">
            <p>
              The name Cosavu came from Arun.
            </p>
            <p>
              <strong className="text-foreground">&ldquo;Co&rdquo;</strong> stands for conserve.
            </p>
            <p>
              <strong className="text-foreground">&ldquo;Savu&rdquo;</strong> is a Finnish word for smoke.
            </p>
            <p className="text-foreground">
              For us, Cosavu means conserving the tokens, compute, water, and energy behind every AI workflow.
            </p>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="mx-auto w-full max-w-7xl px-6 lg:px-12 py-20 lg:py-32">
        <div className="border border-border p-8 sm:p-12 lg:p-16 xl:p-20 flex flex-col items-center gap-8 text-center">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Join us</p>
          <h2 className="font-mono text-3xl font-normal text-foreground leading-[1.15]">
            Want to build the<br />
            <span className="bg-[#3EFFFC] text-black px-2 py-0.5">infrastructure</span> with us?
          </h2>
          <p className="font-mono text-sm text-muted-foreground max-w-sm leading-loose">
            Today, Arun and Thishyaketh bring both market and technical experience from the enterprise clients and projects made possible through Satya&apos;s network.
          </p>
          <div className="flex flex-wrap gap-3 mt-2">
            <Button size="sm" asChild><Link href="/careers">See open roles</Link></Button>
            <Button size="sm" variant="outline" asChild><Link href="/contact">Get in touch</Link></Button>
          </div>
        </div>
      </section>

    </div>
  )
}
