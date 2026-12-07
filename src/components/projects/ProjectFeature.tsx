"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { ProjectPreview } from "@/components/visuals/ProjectPreview";
import { statusLabel, type Project } from "@/content/projects";
import { cn } from "@/lib/cn";

/** Large, alternating project showcase row with scroll parallax. */
export function ProjectFeature({ project, index, total }: { project: Project; index: number; total: number }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);
  const rotate = useTransform(scrollYProgress, [0, 0.5, 1], [2, 0, -1]);
  const flip = index % 2 === 1;

  return (
    <article ref={ref} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16" aria-labelledby={`feature-${project.slug}`}>
      <div className={cn("lg:col-span-7", flip && "lg:order-2")}>
        <Link
          href={`/projects/${project.slug}`}
          className="group relative block"
          aria-label={`View ${project.title} case study`}
          tabIndex={-1}
        >
          <div
            aria-hidden
            className="absolute -inset-6 -z-10 rounded-[2rem] bg-[radial-gradient(60%_60%_at_50%_50%,rgba(255,255,255,0.08),transparent_70%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          />
          <motion.div style={{ y, rotateX: rotate }} className="[perspective:1400px]">
            <div className="transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.02]">
              <ProjectPreview project={project} />
            </div>
          </motion.div>
        </Link>
      </div>

      <div className={cn("lg:col-span-5", flip && "lg:order-1")}>
        <Reveal>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="eyebrow text-paper/80">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <span className="h-px w-6 bg-paper/25" aria-hidden />
            <span className="eyebrow">
              {project.category} · {project.year}
            </span>
          </div>
          <h3 id={`feature-${project.slug}`} className="display-md mt-6">
            {project.title}
          </h3>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-paper/60">{project.summary}</p>

          <ul className="mt-7 flex flex-wrap gap-2" aria-label="Technologies">
            {project.stack.map((t) => (
              <li key={t} className="rounded-full border border-line-strong px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-paper/65">
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <ButtonLink href={`/projects/${project.slug}`} variant="ghost">
              View Project
            </ButtonLink>
            {project.links.live && (
              <ArrowLink href={project.links.live} external aria-label={`${project.title} live demo (opens in a new tab)`}>
                Live Demo
              </ArrowLink>
            )}
            <span className="inline-flex items-center gap-2 text-xs text-paper/45">
              <span className="size-1.5 rounded-full border border-paper/50" aria-hidden />
              {statusLabel[project.status]}
            </span>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
