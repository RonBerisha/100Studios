import type { ReactNode } from "react";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Rise } from "@/components/motion/Rise";
import { ChromeArcs } from "@/components/visuals/ChromeArcs";

/** Shared hero for inner pages: label, large split heading, lede, optional footer slot. */
export function PageHero({
  label,
  title,
  accentWords,
  lede,
  children,
  arcs = true,
}: {
  label: string;
  title: string[];
  accentWords?: string[];
  lede?: ReactNode;
  children?: ReactNode;
  arcs?: boolean;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-line">
      {arcs && <ChromeArcs className="absolute inset-0 -z-10 size-full opacity-50 [mask-image:linear-gradient(90deg,transparent_10%,black_70%)]" />}
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 opacity-50 [mask-image:radial-gradient(ellipse_60%_70%_at_20%_40%,black,transparent)]" />
      <div className="shell pb-16 pt-[calc(var(--header-h)+5rem)] md:pb-24 md:pt-[calc(var(--header-h)+8rem)]">
        <Rise delay={0.05} y={10} className="mb-8 flex items-center gap-3 md:mb-10">
          <span className="h-px w-10 bg-paper/40" aria-hidden />
          <span className="eyebrow text-paper/70">{label}</span>
        </Rise>
        <SplitHeading as="h1" animateOnMount delay={0.1} className="display-xl max-w-[15ch]" lines={title} accentWords={accentWords} />
        {lede && (
          <Rise delay={0.45} className="mt-8 md:mt-12">
            <p className="lede max-w-2xl">{lede}</p>
          </Rise>
        )}
        {children && (
          <Rise delay={0.6} className="mt-10 md:mt-14">
            {children}
          </Rise>
        )}
      </div>
    </section>
  );
}
