import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Rise } from "@/components/motion/Rise";
import { ProjectBriefForm } from "@/components/contact/ProjectBriefForm";
import { ChromeArcs } from "@/components/visuals/ChromeArcs";
import { site } from "@/content/site";
import { isContactDeliveryConfigured } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Start a Project",
  description: "Ready to build? Send 100studios a short project brief: your goals, features, budget and timeline.",
  alternates: { canonical: "/start-project" },
  openGraph: { url: "/start-project", title: "Start a Project — 100studios" },
};

const steps = [
  { t: "Send your brief", d: "Four short steps: you, your project, budget and timing. About three minutes." },
  { t: "We review it", d: "We look at your goals and prepare ideas and questions for a first call." },
  { t: "Discovery call", d: "We talk it through and agree on scope, approach and timeline." },
  { t: "Proposal", d: "You receive a clear proposal with deliverables, timeline and price." },
];

export default function StartProjectPage() {
  const configured = isContactDeliveryConfigured();
  const email = site.contact.email;

  return (
    <section aria-labelledby="start-title" className="relative isolate overflow-hidden">
      <ChromeArcs className="absolute right-0 top-0 -z-10 h-[46rem] w-full opacity-40 [mask-image:linear-gradient(180deg,black,transparent)]" />
      <div className="shell pb-24 pt-[calc(var(--header-h)+5rem)] md:pb-36 md:pt-[calc(var(--header-h)+8rem)]">
        <Rise delay={0.05} y={10} className="mb-8 flex items-center gap-3 md:mb-10">
          <span className="h-px w-10 bg-paper/40" aria-hidden />
          <span className="eyebrow text-paper/70">Start a project</span>
        </Rise>
        <SplitHeading
          as="h1"
          id="start-title"
          animateOnMount
          delay={0.1}
          className="display-xl max-w-[13ch]"
          lines={["Ready to", "Build It?"]}
          accentWords={["Build", "It?"]}
        />
        <Rise delay={0.4} className="mt-8 md:mt-10">
          <p className="lede max-w-xl">
            Tell us about your project and we&apos;ll come back with ideas, questions and next steps. The more we know, the
            better our first conversation.
          </p>
        </Rise>

        <div className="mt-20 grid grid-cols-1 gap-16 lg:mt-28 lg:grid-cols-12 lg:gap-10">
          <Reveal delay={0.1} className="min-w-0 lg:col-span-7">
            <ProjectBriefForm configured={configured} fallbackEmail={email} />
          </Reveal>

          <aside className="min-w-0 lg:col-span-4 lg:col-start-9" aria-label="How it works">
            <Reveal delay={0.2}>
              <h2 className="eyebrow mb-6">How it works</h2>
              <ol className="space-y-7">
                {steps.map((s, i) => (
                  <li key={s.t} className="grid grid-cols-[2.5rem_1fr]">
                    <span className="font-mono text-xs text-paper/55">0{i + 1}</span>
                    <div>
                      <p className="font-medium text-paper/90">{s.t}</p>
                      <p className="mt-1 text-sm leading-relaxed text-paper/50">{s.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={0.3} className="mt-16 border-t border-line pt-8">
              <p className="text-sm leading-relaxed text-paper/60">Just have a quick question?</p>
              <Link
                href="/contact"
                className="group mt-3 inline-flex items-center gap-2 text-sm font-medium text-paper/85 transition-colors hover:text-paper"
              >
                Send us a message instead
                <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </aside>
        </div>
      </div>
    </section>
  );
}
