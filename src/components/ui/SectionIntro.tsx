import type { ReactNode } from "react";
import { SplitHeading, type HeadingLine } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

/** Consistent section opener: mono index label, split-reveal heading, optional lede + aside. */
export function SectionIntro({
  index,
  label,
  title,
  accentWords,
  lede,
  aside,
  as = "h2",
  size = "lg",
  className,
  id,
}: {
  index?: string;
  label: string;
  title: HeadingLine[];
  accentWords?: string[];
  lede?: ReactNode;
  aside?: ReactNode;
  as?: "h1" | "h2";
  size?: "xl" | "lg" | "md";
  className?: string;
  id?: string;
}) {
  return (
    <div className={cn("grid gap-10 lg:grid-cols-12 lg:items-end", className)}>
      <div className="lg:col-span-8">
        <Reveal y={12} className="mb-6 flex items-center gap-3 md:mb-8">
          {index && <span className="eyebrow text-paper/80">{index}</span>}
          <span className="h-px w-8 bg-paper/25" aria-hidden />
          <span className="eyebrow">{label}</span>
        </Reveal>
        <SplitHeading
          as={as}
          id={id}
          lines={title}
          accentWords={accentWords}
          animateOnMount={as === "h1"}
          delay={as === "h1" ? 0.15 : 0}
          className={size === "xl" ? "display-xl" : size === "lg" ? "display-lg" : "display-md"}
        />
      </div>
      {(lede || aside) && (
        <Reveal delay={0.15} className="lg:col-span-4 lg:pb-3">
          {lede && <p className="lede text-base md:text-lg">{lede}</p>}
          {aside && <div className="mt-6">{aside}</div>}
        </Reveal>
      )}
    </div>
  );
}
