import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { ServiceGlyph } from "@/components/visuals/ServiceGlyph";
import { FinalCta } from "@/components/home/FinalCta";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website development, e-commerce, web applications, UI/UX design and custom digital solutions — designed and built by 100studios.",
  alternates: { canonical: "/services" },
  openGraph: { url: "/services", title: "Services — 100studios" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Services"
        title={["Design. Development.", "Digital Solutions."]}
        accentWords={["Digital", "Solutions."]}
        lede="We help businesses plan, design and build the digital products they need — from a first website to a custom platform. Every engagement is shaped around your goals rather than a fixed package."
      >
        <nav aria-label="Services on this page">
          <ul className="flex flex-wrap gap-2">
            {services.map((s) => (
              <li key={s.slug}>
                <a
                  href={`#${s.slug}`}
                  className="inline-flex items-center gap-3 rounded-full border border-line-strong px-4 py-2 text-sm text-paper/70 transition-colors hover:border-paper/60 hover:text-paper"
                >
                  <span className="font-mono text-[0.7rem] text-paper/55">{s.index}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <div>
        {services.map((service) => (
          <section
            key={service.slug}
            id={service.slug}
            aria-labelledby={`${service.slug}-title`}
            className="scroll-mt-24 border-b border-line py-24 md:py-32"
          >
            <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-5">
                <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
                  <Reveal>
                    <div className="flex items-center gap-5">
                      <span className="font-mono text-sm text-paper/55">{service.index}</span>
                      <span className="h-px w-10 bg-line-strong" aria-hidden />
                      <ServiceGlyph name={service.glyph} className="size-12 text-paper/80" />
                    </div>
                    <h2 id={`${service.slug}-title`} className="display-md mt-8">
                      {service.title}
                    </h2>
                    <p className="mt-5 max-w-sm text-lg leading-relaxed text-paper/60">{service.summary}</p>
                    <div className="mt-9">
                      <ButtonLink href={`/start-project?type=${encodeURIComponent(service.projectType)}`}>{service.cta}</ButtonLink>
                    </div>
                  </Reveal>
                </div>
              </div>

              <div className="lg:col-span-7">
                <Reveal>
                  <p className="text-xl leading-relaxed text-paper/80 md:text-2xl md:leading-[1.5] md:tracking-[-0.015em]">
                    {service.description}
                  </p>
                </Reveal>

                <div className="mt-14 md:mt-16">
                  <h3 className="eyebrow mb-6">What&apos;s included</h3>
                  <RevealGroup className="grid border-t border-line sm:grid-cols-2" stagger={0.05}>
                    {service.included.map((item) => (
                      <RevealItem key={item} y={12} className="flex items-center gap-4 border-b border-line py-4 sm:odd:pr-6 sm:even:border-l sm:even:pl-6">
                        <Check aria-hidden strokeWidth={1.5} className="size-4 shrink-0 text-paper/50" />
                        <span className="text-paper/80">{item}</span>
                      </RevealItem>
                    ))}
                  </RevealGroup>
                </div>

                <div className="mt-14 md:mt-16">
                  <h3 className="eyebrow mb-6">Benefits</h3>
                  <RevealGroup className="grid gap-8 sm:grid-cols-3 sm:gap-6">
                    {service.benefits.map((b, i) => (
                      <RevealItem key={b.title} className="relative border-t border-line-strong pt-5">
                        <span className="absolute -top-px left-0 h-px w-8 bg-paper" aria-hidden />
                        <p className="font-mono text-xs text-paper/55">0{i + 1}</p>
                        <p className="mt-3 text-lg font-semibold tracking-[-0.02em]">{b.title}</p>
                        <p className="mt-2 text-sm leading-relaxed text-paper/55">{b.text}</p>
                      </RevealItem>
                    ))}
                  </RevealGroup>
                </div>

                <Reveal className="mt-14 flex flex-col gap-2 border-l border-line-strong pl-6 md:mt-16">
                  <span className="eyebrow">Ideal for</span>
                  <p className="text-paper/75">{service.idealFor}</p>
                </Reveal>
              </div>
            </div>
          </section>
        ))}
      </div>

      <FinalCta
        title={["Not Sure Where", "to Start?"]}
        accent={["to", "Start?"]}
        text="Tell us what you're trying to achieve. We'll help you define the right scope, approach and next steps."
        button="Start a Project"
      />
    </>
  );
}
