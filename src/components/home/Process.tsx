"use client";

import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { processSteps } from "@/content/approach";
import { cn } from "@/lib/cn";

/** Scroll-driven timeline: the rail fills as you scroll, and each stage lights up when reached. */
export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const [reached, setReached] = useState(-1);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const step = Math.min(processSteps.length - 1, Math.floor(v * processSteps.length + 0.15));
    setReached(v <= 0.01 ? -1 : step);
  });

  return (
    <section aria-labelledby="process-title" className="relative overflow-hidden border-t border-line py-28 md:py-40">
      <div className="shell">
        <SectionIntro
          id="process-title"
          index="04"
          label="Process"
          title={["From Concept", "to Creation."]}
          accentWords={["Creation."]}
          lede="A clear, collaborative process — so you always know what is happening, what comes next and why."
        />

        <div ref={ref} className="relative mt-20 md:mt-28">
          {/* rails */}
          <div aria-hidden className="absolute left-[0.6875rem] top-2 bottom-2 w-px bg-line-strong lg:left-0 lg:right-0 lg:top-[0.6875rem] lg:bottom-auto lg:h-px lg:w-auto">
            <motion.div
              className="absolute inset-0 origin-top bg-[linear-gradient(180deg,#fff,#9a9da3)] lg:hidden"
              style={{ scaleY: progress }}
            />
            <motion.div
              className="absolute inset-0 hidden origin-left bg-[linear-gradient(90deg,#9a9da3,#fff)] lg:block"
              style={{ scaleX: progress }}
            />
          </div>

          <ol className="grid gap-14 lg:grid-cols-4 lg:gap-10">
            {processSteps.map((step, i) => {
              const on = i <= reached;
              return (
                <li key={step.index} className="relative pl-12 lg:pl-0 lg:pt-14">
                  {/* node */}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute left-0 top-0 grid size-[1.375rem] place-items-center rounded-full border transition-[border-color,background-color] duration-700 lg:top-0",
                      on ? "border-paper bg-paper" : "border-line-strong bg-ink",
                    )}
                  >
                    <span className={cn("size-1.5 rounded-full transition-colors duration-700", on ? "bg-ink" : "bg-paper/30")} />
                  </span>

                  <span
                    className={cn(
                      "block font-semibold leading-none tracking-[-0.06em] transition-colors duration-700 text-[clamp(4rem,7vw,6.5rem)]",
                      on ? "text-chrome" : "text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.22)]",
                    )}
                    aria-hidden
                  >
                    {step.index}
                  </span>
                  <h3 className="mt-6 text-2xl font-semibold tracking-[-0.03em]">
                    <span className="sr-only">Step {step.index}: </span>
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-xs leading-relaxed text-paper/60 lg:min-h-[3.25rem]">{step.text}</p>
                  <ul className="mt-6 space-y-2 border-t border-line pt-5">
                    {step.detail.map((d) => (
                      <li key={d} className="flex items-center gap-3 text-sm text-paper/50">
                        <span aria-hidden className={cn("h-px w-3 transition-colors duration-700", on ? "bg-paper" : "bg-paper/30")} />
                        {d}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
