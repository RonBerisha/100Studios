import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Above-the-fold entrance (fade + rise) done in CSS, so it starts at first paint
 * instead of waiting for hydration. Use `Reveal` for scroll-triggered content.
 */
export function Rise({
  children,
  delay = 0,
  className,
  y,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** Rise distance in px (default 18). */
  y?: number;
}) {
  const style = { "--delay": `${delay}s`, ...(y !== undefined ? { "--rise": `${y}px` } : {}) } as CSSProperties;
  return (
    <div className={cn("animate-rise", className)} style={style}>
      {children}
    </div>
  );
}
