import type { Metadata } from "next";
import { Logo } from "@/components/brand/Logo";
import { PageHero } from "@/components/ui/PageHero";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { ChromeArcs } from "@/components/visuals/ChromeArcs";
import { FinalCta } from "@/components/home/FinalCta";

export const metadata: Metadata = {
  title: "About",
  description:
    "100studios is an independent digital agency focused on creating modern websites, applications and digital experiences.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "About — 100studios" },
};

const pillars = [
  {
    label: "Philosophy",
    title: "Clarity over complexity.",
    text: "We believe the best digital products feel effortless. That takes discipline: removing what doesn't serve the user, and refining what does until it feels inevitable. Every decision we make is measured against a simple question — does this make the experience clearer?",
  },
  {
    label: "Approach",
    title: "Design and code, side by side.",
    text: "Design and development aren't separate phases handed from one person to the next. We think through interaction, performance and content structure from the first sketch, and keep refining the design while we build — so what launches matches what was imagined.",
  },
  {
    label: "Quality",
    title: "Built to last, not just to launch.",
    text: "We write clean, maintainable code, test across devices and browsers, and treat accessibility, performance and SEO as part of the job — not optional extras. The details users never consciously notice are the ones we care about most.",
  },
  {
    label: "Vision",
    title: "Technology that moves businesses forward.",
    text: "The web keeps changing, and so do the expectations of the people who use it. Our aim is to help businesses keep pace — adopting modern tools thoughtfully, and building digital foundations they can grow on for years.",
  },
];

const commitments = [
  "Honest scoping and clear communication",
  "Modern, maintainable technology",
  "Accessibility and performance by default",
  "Design that reflects your brand — not a template",
  "A transparent process at every stage",
  "A clear, documented handover at launch",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About 100studios"
        title={["Building", "What's Next."]}
        accentWords={["What's", "Next."]}
        lede="100studios is an independent digital agency focused on creating modern websites, applications and digital experiences — combining considered design with reliable engineering to help businesses move forward."
      />

      {/* Statement */}
      <section aria-labelledby="statement-title" className="py-24 md:py-36">
        <div className="shell">
          <h2 id="statement-title" className="sr-only">
            Our statement
          </h2>
          <SplitHeading
            as="p"
            className="max-w-[22ch] text-[clamp(2rem,4.6vw,4.4rem)] font-semibold leading-[1.04] tracking-[-0.045em]"
            lines={["We exist to turn ideas into digital products that are useful, beautiful and built to last."]}
            accentWords={["useful,", "beautiful", "built", "to", "last."]}
            stagger={0.03}
          />
        </div>
      </section>

      {/* Pillars */}
      <section aria-label="How we work" className="border-t border-line">
        {pillars.map((p, i) => (
          <article key={p.label} className="border-b border-line" aria-labelledby={`pillar-${i}`}>
            <div className="shell grid gap-8 py-16 md:py-24 lg:grid-cols-12 lg:gap-10">
              <Reveal className="lg:col-span-3">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-sm text-paper/55">0{i + 1}</span>
                  <span className="h-px w-8 bg-line-strong" aria-hidden />
                  <span className="eyebrow text-paper/75">{p.label}</span>
                </div>
              </Reveal>
              <Reveal delay={0.05} className="lg:col-span-4">
                <h3 id={`pillar-${i}`} className="display-sm">
                  {p.title}
                </h3>
              </Reveal>
              <Reveal delay={0.12} className="lg:col-span-5">
                <p className="text-lg leading-relaxed text-paper/60">{p.text}</p>
              </Reveal>
            </div>
          </article>
        ))}
      </section>

      {/* Commitment */}
      <section aria-labelledby="commit-title" className="py-24 md:py-36">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal y={12} className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-paper/25" aria-hidden />
              <span className="eyebrow">Our commitment</span>
            </Reveal>
            <SplitHeading id="commit-title" className="display-md" lines={["What every client", "can expect."]} accentWords={["can", "expect."]} />
          </div>
          <RevealGroup className="grid border-t border-line sm:grid-cols-2 lg:col-span-7" stagger={0.06}>
            {commitments.map((c, i) => (
              <RevealItem key={c} y={14} className="flex items-baseline gap-5 border-b border-line py-6 sm:odd:pr-6 sm:even:border-l sm:even:pl-6">
                <span className="font-mono text-xs text-paper/55">0{i + 1}</span>
                <span className="text-lg tracking-[-0.01em] text-paper/85">{c}</span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Brand banner — mirrors the moodboard banner */}
      <section aria-label="100studios" className="relative isolate overflow-hidden border-y border-line">
        <ChromeArcs className="absolute inset-0 -z-10 size-full opacity-80" />
        <ChromeArcs flip className="absolute inset-0 -z-10 size-full opacity-40" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_45%_60%_at_50%_50%,rgba(0,0,0,0.92),transparent_80%)]" />
        <div className="shell flex flex-col items-center py-32 text-center md:py-44">
          <Reveal y={20}>
            <Logo className="h-14 sm:h-20 md:h-28" sizes="(min-width: 768px) 560px, 360px" />
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-10 font-mono text-xs tracking-[0.5em] text-paper/75 md:text-sm">
              BUILD<span className="px-3 text-steel">·</span>INNOVATE<span className="px-3 text-steel">·</span>GROW
            </p>
          </Reveal>
        </div>
      </section>

      <FinalCta
        title={["Let's Build", "What's Next."]}
        accent={["What's", "Next."]}
        text="We'd love to hear about your business and the ideas you're working on."
        button="Get in Touch"
      />
    </>
  );
}
