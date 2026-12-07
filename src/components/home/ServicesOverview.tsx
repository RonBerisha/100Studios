import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { ArrowLink } from "@/components/ui/Button";
import { ServiceGlyph } from "@/components/visuals/ServiceGlyph";
import { featuredServices } from "@/content/services";

export function ServicesOverview() {
  return (
    <section aria-labelledby="services-title" className="relative py-28 md:py-40">
      <div className="shell">
        <SectionIntro
          id="services-title"
          index="01"
          label="Services"
          title={["What We Create."]}
          accentWords={["Create."]}
          lede="From first impression to complex platforms — we design and build the digital products that move a business forward."
          aside={<ArrowLink href="/services">All services</ArrowLink>}
        />

        <RevealGroup className="mt-16 grid border-l border-t border-line sm:grid-cols-2 md:mt-24 xl:grid-cols-4" stagger={0.1}>
          {featuredServices.map((service, i) => (
            <RevealItem key={service.slug} className="border-b border-r border-line">
              <Link
                href={`/services#${service.slug}`}
                className="group relative flex h-full min-h-[24rem] flex-col overflow-hidden p-7 outline-offset-[-2px] md:min-h-[28rem] md:p-9"
              >
                {/* hover light */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 bg-[radial-gradient(120%_80%_at_0%_0%,rgba(255,255,255,0.09),transparent_60%)]"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-[linear-gradient(90deg,#fff,#7d8086,transparent)] transition-transform duration-700 ease-out-expo group-hover:scale-x-100"
                />

                <div className="flex items-start justify-between">
                  <span className="eyebrow">0{i + 1}</span>
                  <ArrowUpRight
                    aria-hidden
                    strokeWidth={1.5}
                    className="size-5 text-paper/30 transition-all duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-paper"
                  />
                </div>

                <ServiceGlyph
                  name={service.glyph}
                  className="mt-12 text-paper/75 transition-transform duration-700 ease-out-expo group-hover:scale-110 group-hover:text-paper md:mt-16"
                />

                <div className="mt-auto pt-12">
                  <h3 className="display-sm transition-transform duration-700 ease-out-expo group-hover:translate-x-1">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-paper/55">{service.summary}</p>
                  <span className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-paper/70 transition-colors group-hover:text-paper">
                    Learn more
                    <span className="h-px w-6 bg-current transition-[width] duration-500 ease-out-expo group-hover:w-10" />
                  </span>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
