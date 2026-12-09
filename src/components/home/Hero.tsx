"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Logo } from "@/components/brand/Logo";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { ButtonLink } from "@/components/ui/Button";
import { ChromeCanvas } from "@/components/visuals/ChromeCanvas";
import { BuildCard } from "@/components/home/BuildCard";
import { Rise } from "@/components/motion/Rise";

const capabilities = ["Websites", "Web Applications", "UI/UX Design", "Digital Solutions"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink"
    >
      {/* Scene */}
      <motion.div className="absolute inset-0 -z-20" style={{ scale: sceneScale }}>
        <ChromeCanvas />
      </motion.div>
      {/* Legibility + atmosphere */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,0,0,0.85)_0%,rgba(0,0,0,0.35)_45%,rgba(0,0,0,0.2)_70%,#000_100%)] lg:bg-[linear-gradient(90deg,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.6)_34%,rgba(0,0,0,0)_62%),linear-gradient(180deg,transparent_70%,#000_100%)]"
      />
      <div
        aria-hidden
        className="bg-grid absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_60%_55%_at_22%_45%,black,transparent)]"
      />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="shell relative flex flex-1 flex-col justify-center pb-14 pt-[calc(var(--header-h)+4rem)] md:pb-20"
      >
        <Rise delay={0.2} y={10} className="mb-8 flex items-center gap-4 md:mb-10">
          <span className="h-px w-10 bg-paper/40" />
          <p className="eyebrow text-paper/70">
            Digital agency<span className="hidden sm:inline"> · Web design &amp; development</span>
          </p>
        </Rise>

        <SplitHeading
          as="h1"
          id="hero-title"
          animateOnMount
          delay={0.25}
          stagger={0.07}
          className="display-xl max-w-[12ch] max-sm:text-[clamp(3.1rem,14.5vw,4.5rem)]"
          lines={["Ideas. Built", "for the Future."]}
          accentWords={["Future."]}
          accentClassName="text-chrome text-chrome-animated"
        />

        <Rise delay={0.75} className="mt-8 md:mt-10">
          <p className="lede max-w-[34rem]">
            We design and develop modern digital experiences that help businesses move forward.
          </p>
        </Rise>

        <Rise delay={0.9} className="mt-10 flex flex-wrap items-center gap-3 md:mt-12 md:gap-4">
          <ButtonLink href="/start-project" size="lg">
            Start a Project
          </ButtonLink>
          <ButtonLink href="/projects" size="lg" variant="ghost">
            Explore Our Work
          </ButtonLink>
        </Rise>
      </motion.div>

      <BuildCard />

      {/* Bottom rail */}
      <Rise delay={1.2} y={0} className="shell relative pb-8">
        <div className="flex items-end justify-between gap-6 border-t border-line pt-6">
          <div className="flex items-center gap-4">
            <span className="relative block h-10 w-px overflow-hidden bg-paper/15" aria-hidden>
              <span className="animate-scroll-line absolute inset-x-0 top-0 h-1/2 bg-paper" />
            </span>
            <span className="eyebrow">Scroll</span>
          </div>

          <ul className="hidden items-center gap-6 lg:flex" aria-label="What we create">
            {capabilities.map((c, i) => (
              <li key={c} className="flex items-center gap-6">
                {i > 0 && <span aria-hidden className="size-1 rounded-full bg-paper/30" />}
                <span className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-paper/60">{c}</span>
              </li>
            ))}
          </ul>

          <div className="relative overflow-hidden" aria-hidden>
            <Logo eager className="h-4 opacity-80 md:h-5" sizes="120px" />
          </div>
        </div>
      </Rise>
    </section>
  );
}
