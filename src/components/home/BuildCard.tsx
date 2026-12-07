"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

const stages = ["Discovery", "Design", "Development", "Launch"];

/**
 * Floating glass "browser" that assembles a website layout in front of the chrome scene —
 * a quick visual signal that the studio builds websites and applications. Desktop only.
 */
export function BuildCard() {
  const reduce = useReducedMotion();
  const [stage, setStage] = useState(reduce ? 3 : 0);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setStage((s) => (s + 1) % stages.length), 2600);
    return () => window.clearInterval(id);
  }, [reduce]);

  const block = (show: boolean, delay = 0) => ({
    initial: false as const,
    animate: { opacity: show ? 1 : 0.12, scaleX: show ? 1 : 0.6 },
    transition: { duration: 0.9, ease: EASE, delay },
    style: { originX: 0 },
  });

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute right-[max(var(--gutter),calc((100vw-92rem)/2+var(--gutter)))] top-[calc(50%-1rem)] hidden w-[22rem] -translate-y-1/2 xl:block 2xl:w-[25rem]"
      initial={{ opacity: 0, y: 40, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1.6, ease: EASE, delay: 1.1 }}
      style={{ perspective: 1200 }}
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="overflow-hidden rounded-2xl border border-white/15 bg-white/[0.045] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl"
      >
        {/* window bar */}
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <div className="flex gap-1.5">
            <span className="size-2 rounded-full bg-white/25" />
            <span className="size-2 rounded-full bg-white/15" />
            <span className="size-2 rounded-full bg-white/10" />
          </div>
          <div className="flex-1 rounded-full bg-white/[0.06] px-3 py-1 font-mono text-[0.62rem] tracking-wider text-white/55">
            yourbusiness.com
          </div>
        </div>

        {/* assembling layout */}
        <div className="space-y-3 p-5">
          <div className="flex items-center justify-between">
            <motion.div className="h-2 w-10 rounded-full bg-white/70" {...block(stage >= 1)} />
            <div className="flex gap-2">
              {[0, 1, 2].map((i) => (
                <motion.div key={i} className="h-1.5 w-6 rounded-full bg-white/30" {...block(stage >= 1, 0.05 * i)} />
              ))}
            </div>
          </div>
          <motion.div
            className="relative h-28 overflow-hidden rounded-lg border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.14),rgba(255,255,255,0.02)_45%,rgba(255,255,255,0.1))]"
            {...block(stage >= 1, 0.1)}
          >
            <div className="absolute bottom-4 left-4 space-y-2">
              <motion.div className="h-3 w-36 rounded-sm bg-white/85" {...block(stage >= 2, 0.15)} />
              <motion.div className="h-3 w-24 rounded-sm bg-white/45" {...block(stage >= 2, 0.2)} />
            </div>
            <motion.div className="absolute bottom-4 right-4 h-5 w-14 rounded-full bg-white" {...block(stage >= 2, 0.3)} />
          </motion.div>
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="h-14 rounded-md border border-white/10 bg-white/[0.05]"
                {...block(stage >= 2, 0.1 + i * 0.08)}
              />
            ))}
          </div>
          <div className="space-y-1.5 pt-1">
            <motion.div className="h-1.5 w-full rounded-full bg-white/15" {...block(stage >= 3)} />
            <motion.div className="h-1.5 w-4/5 rounded-full bg-white/15" {...block(stage >= 3, 0.05)} />
          </div>
        </div>

        {/* status */}
        <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 font-mono text-[0.62rem] uppercase tracking-[0.18em]">
          <span className="text-white/55">Stage</span>
          <span className="flex items-center gap-2 text-white/80">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-white/60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-white" />
            </span>
            {String(stage + 1).padStart(2, "0")} — {stages[stage]}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
