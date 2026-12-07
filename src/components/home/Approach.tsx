"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { principles } from "@/content/approach";
import { cn } from "@/lib/cn";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * "Why 100studios" — a sticky statement on the left and an interactive typographic index on the right.
 * Rows activate on hover/focus (desktop) and as they cross the viewport centre (all devices).
 */
export function Approach() {
  const [active, setActive] = useState(0);

  return (
    <section aria-labelledby="approach-title" className="relative border-t border-line py-28 md:py-40">
      <div className="shell grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+4rem)]">
            <Reveal y={12} className="mb-8 flex items-center gap-3">
              <span className="eyebrow text-paper/80">03</span>
              <span className="h-px w-8 bg-paper/25" aria-hidden />
              <span className="eyebrow">Why 100studios</span>
            </Reveal>
            <SplitHeading
              id="approach-title"
              className="display-lg"
              lines={["Not Just Websites.", "Digital Experiences."]}
              accentWords={["Digital", "Experiences."]}
            />
            <Reveal delay={0.2}>
              <p className="lede mt-8 max-w-md text-base md:text-lg">
                We combine design, technology and strategy to create products that look exceptional and work flawlessly.
              </p>
            </Reveal>

            {/* live indicator of the active principle */}
            <div className="mt-12 hidden items-center gap-4 lg:flex" aria-hidden>
              <span className="font-mono text-5xl font-medium tracking-tight text-paper">
                {String(active + 1).padStart(2, "0")}
              </span>
              <span className="h-px flex-1 bg-line-strong">
                <motion.span
                  className="block h-px bg-paper"
                  animate={{ width: `${((active + 1) / principles.length) * 100}%` }}
                  transition={{ duration: 0.8, ease: EASE }}
                />
              </span>
              <span className="font-mono text-sm text-paper/55">0{principles.length}</span>
            </div>
          </div>
        </div>

        <ol className="lg:col-span-7 lg:col-start-6 lg:pl-10">
          {principles.map((p, i) => {
            const on = active === i;
            return (
              <motion.li
                key={p.title}
                className="border-t border-line last:border-b"
                onViewportEnter={() => setActive(i)}
                viewport={{ margin: "-45% 0px -45% 0px" }}
              >
                <div
                  tabIndex={0}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group relative grid cursor-default grid-cols-[3rem_1fr] gap-x-4 py-9 outline-offset-4 md:grid-cols-[4.5rem_1fr] md:py-12"
                >
                  <span
                    className={cn(
                      "pt-2 font-mono text-xs tracking-[0.2em] transition-colors duration-500",
                      on ? "text-paper" : "text-paper/55",
                    )}
                  >
                    0{i + 1}
                  </span>
                  <div>
                    <h3
                      className={cn(
                        "text-[clamp(1.75rem,3.4vw,3.1rem)] font-semibold leading-[1.02] tracking-[-0.045em] transition-[color,transform] duration-700 ease-out-expo",
                        on ? "translate-x-0 text-paper" : "text-paper/45 group-hover:text-paper/70",
                      )}
                    >
                      {p.title}
                    </h3>
                    <div
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-700 ease-out-expo",
                        on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 max-lg:grid-rows-[1fr] max-lg:opacity-100",
                      )}
                    >
                      <p className="overflow-hidden">
                        <span className="block max-w-lg pt-5 leading-relaxed text-paper/60">{p.text}</span>
                      </p>
                    </div>
                  </div>
                  <span
                    aria-hidden
                    className={cn(
                      "absolute -top-px left-0 h-px bg-[linear-gradient(90deg,#fff,#8a8d93_60%,transparent)] transition-[width] duration-1000 ease-out-expo",
                      on ? "w-full" : "w-0",
                    )}
                  />
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
