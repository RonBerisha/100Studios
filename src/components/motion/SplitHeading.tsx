"use client";

import { motion } from "framer-motion";
import { createElement, Fragment, type CSSProperties, type ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

export type HeadingLine = string | { text: string; className?: string };

/**
 * Masked line-by-line, word-by-word text reveal.
 * Each line is a block; words rise from behind an overflow mask.
 * Screen readers get the plain sentence from visually hidden text (valid on any element).
 *
 * `animateOnMount` (hero headings) uses a CSS animation so the heading paints at first paint,
 * without waiting for hydration; scroll-triggered headings use Framer Motion's whileInView.
 */
export function SplitHeading({
  as = "h2",
  lines,
  className,
  delay = 0,
  stagger = 0.06,
  animateOnMount = false,
  accentWords = [],
  accentClassName = "text-chrome",
  id,
}: {
  as?: "h1" | "h2" | "h3" | "p";
  lines: HeadingLine[];
  className?: string;
  delay?: number;
  stagger?: number;
  /** Hero headings animate immediately instead of waiting for scroll. */
  animateOnMount?: boolean;
  /** Words rendered with the accent style (e.g. chrome). Matched exactly. */
  accentWords?: string[];
  accentClassName?: string;
  id?: string;
}) {
  const normalized = lines.map((l) => (typeof l === "string" ? { text: l } : l));
  const label = normalized.map((l) => l.text).join(" ");
  let wordIndex = 0;

  const words = normalized.map((line) => line.text.split(" ").map((word) => ({ word, i: wordIndex++ })));
  const accent = (word: string) => (accentWords.includes(word) ? accentClassName : "");

  const renderLines = (renderWord: (word: string, i: number) => ReactNode) =>
    normalized.map((line, li) => (
      <span key={li} className={`block ${line.className ?? ""}`}>
        {words[li].map(({ word, i }, wi, arr) => (
          <Fragment key={wi}>
            <span className="inline-block overflow-hidden pb-[0.3em] -mb-[0.3em] align-bottom">{renderWord(word, i)}</span>
            {wi < arr.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    ));

  const content: ReactNode = animateOnMount ? (
    <span className="block" aria-hidden="true">
      {renderLines((word, i) => (
        <span className="animate-word inline-block" style={{ "--delay": `${delay + i * stagger}s` } as CSSProperties}>
          <span className={`inline-block ${accent(word)}`}>{word}</span>
        </span>
      ))}
    </span>
  ) : (
    <motion.span
      className="block"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      aria-hidden="true"
    >
      {renderLines((word, i) => (
        <motion.span
          className={`inline-block ${accent(word)}`}
          variants={{
            hidden: { y: "110%", opacity: 0 },
            show: { y: "0%", opacity: 1, transition: { duration: 1.1, ease: EASE, delay: delay + i * stagger } },
          }}
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );

  return createElement(
    as,
    { className, id },
    <span className="sr-only">{label}</span>,
    content,
  );
}
