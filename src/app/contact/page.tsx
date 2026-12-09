import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Rise } from "@/components/motion/Rise";
import { ContactForm } from "@/components/contact/ContactForm";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { ChromeArcs } from "@/components/visuals/ChromeArcs";
import { getSocialLinks, site } from "@/content/site";
import { isContactDeliveryConfigured } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project with 100studios. Tell us about your website, web application or digital product idea.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: "Contact — 100studios" },
};

const steps = [
  { t: "Tell us about your project", d: "Share your goals, timeline and anything you already have in mind." },
  { t: "We review your enquiry", d: "We look at what you need and prepare questions for a first conversation." },
  { t: "We talk it through", d: "Together we define scope, approach and the right next steps." },
];

export default function ContactPage() {
  const configured = isContactDeliveryConfigured();
  const socials = getSocialLinks();
  const email = site.contact.email;

  return (
    <section aria-labelledby="contact-title" className="relative isolate overflow-hidden">
      <ChromeArcs className="absolute right-0 top-0 -z-10 h-[46rem] w-full opacity-40 [mask-image:linear-gradient(180deg,black,transparent)]" />
      <div className="shell pb-24 pt-[calc(var(--header-h)+5rem)] md:pb-36 md:pt-[calc(var(--header-h)+8rem)]">
        <Rise delay={0.05} y={10} className="mb-8 flex items-center gap-3 md:mb-10">
          <span className="h-px w-10 bg-paper/40" aria-hidden />
          <span className="eyebrow text-paper/70">Contact</span>
        </Rise>
        <SplitHeading
          as="h1"
          id="contact-title"
          animateOnMount
          delay={0.1}
          className="display-xl max-w-[13ch]"
          lines={["Let's Start", "Something New."]}
          accentWords={["Something", "New."]}
        />
        <Rise delay={0.4} className="mt-8 md:mt-10">
          <p className="lede max-w-xl">Your next digital project starts with a conversation. Tell us what you have in mind.</p>
        </Rise>

        <div className="mt-20 grid gap-16 lg:mt-28 lg:grid-cols-12 lg:gap-10">
          <Reveal delay={0.1} className="lg:col-span-7">
            <Link
              href="/start-project"
              className="group mb-12 flex items-center justify-between gap-6 border border-line-strong p-5 transition-colors duration-300 hover:border-paper/60 md:p-6"
            >
              <span>
                <span className="block font-medium text-paper">Ready to build something?</span>
                <span className="mt-1 block text-sm leading-relaxed text-paper/60">
                  Send a project brief with your goals, budget and timeline, and we&apos;ll come back with next steps.
                </span>
              </span>
              <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line-strong transition-colors duration-300 group-hover:border-paper group-hover:bg-paper group-hover:text-ink">
                <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-5" />
              </span>
            </Link>
            <ContactForm configured={configured} fallbackEmail={email} />
          </Reveal>

          <aside className="lg:col-span-4 lg:col-start-9" aria-label="Other ways to reach us">
            <Reveal delay={0.2}>
              <h2 className="eyebrow mb-6">Direct</h2>
              <ul className="border-t border-line">
                {email && (
                  <li>
                    <a
                      href={`mailto:${email}`}
                      className="group flex items-center justify-between gap-4 border-b border-line py-5 transition-colors hover:text-paper"
                    >
                      <span className="flex items-center gap-4 text-paper/80 group-hover:text-paper">
                        <SocialIcon name="email" />
                        {email}
                      </span>
                      <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-4 text-paper/55 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-paper" />
                    </a>
                  </li>
                )}
                {socials.map((s) => (
                  <li key={s.key}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 border-b border-line py-5"
                    >
                      <span className="flex items-center gap-4 text-paper/80 group-hover:text-paper">
                        <SocialIcon name={s.key} />
                        {s.label}
                        <span className="sr-only">(opens in a new tab)</span>
                      </span>
                      <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-4 text-paper/55 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-paper" />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.3} className="mt-16">
              <h2 className="eyebrow mb-6">What happens next</h2>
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
          </aside>
        </div>
      </div>
    </section>
  );
}
