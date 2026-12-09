"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useState, type ReactNode } from "react";
import { projectCategories, type Project, type ProjectCategory } from "@/content/projects";
import { cn } from "@/lib/cn";

type Filter = "All" | ProjectCategory;

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Client-side category filter. Cards are rendered on the server and passed in as `cards`
 * (keyed by slug), so the filter only toggles visibility with a layout animation.
 */
export function ProjectGrid({ projects, cards }: { projects: Project[]; cards: Record<string, ReactNode> }) {
  const [filter, setFilter] = useState<Filter>("All");
  const filters: Filter[] = ["All", ...projectCategories.filter((c) => projects.some((p) => p.category === c))];
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const count = (f: Filter) => (f === "All" ? projects.length : projects.filter((p) => p.category === f).length);

  return (
    <LayoutGroup>
      <div className="flex flex-col gap-6 border-b border-line pb-8 md:flex-row md:items-center md:justify-between">
        {/* Filtering only helps once there is more than one category. */}
        <div role="group" aria-label="Filter projects by category" className={cn("flex flex-wrap gap-2", filters.length <= 2 && "hidden")}>
          {filters.map((f) => {
            const active = f === filter;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f)}
                className={cn(
                  "relative inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm transition-colors duration-300",
                  active ? "text-ink" : "border border-line-strong text-paper/65 hover:border-paper/50 hover:text-paper",
                )}
              >
                {active && (
                  <motion.span layoutId="filter-pill" className="absolute inset-0 -z-0 rounded-full bg-paper" transition={{ duration: 0.5, ease: EASE }} />
                )}
                <span className="relative">{f}</span>
                <span className={cn("relative font-mono text-[0.68rem]", active ? "text-ink/60" : "text-paper/55")}>{count(f)}</span>
              </button>
            );
          })}
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-paper/55" aria-live="polite">
          Showing {visible.length} of {projects.length}
        </p>
      </div>

      <motion.ul layout className="mt-14 grid grid-cols-1 gap-x-10 gap-y-20 md:mt-20 md:grid-cols-2 md:gap-y-28">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((p) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              {cards[p.slug]}
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </LayoutGroup>
  );
}
