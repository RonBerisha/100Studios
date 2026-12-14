"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef, type ReactNode, type PointerEvent } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost";
type Size = "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-3 rounded-full font-medium tracking-[-0.01em] transition-[background-color,color,border-color] duration-500 ease-out-expo whitespace-nowrap isolate overflow-hidden";

const variants: Record<Variant, string> = {
  primary: "bg-lime text-ink hover:bg-lime-hover",
  ghost: "border border-line-strong text-paper hover:border-paper/60 bg-black/40 backdrop-blur-md",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[0.92rem]",
  lg: "h-14 px-7 text-base",
};

function useMagnet(strength = 0.28) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.6 });

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };
  return { style: { x: sx, y: sy }, onPointerMove, onPointerLeave };
}

function Inner({ children, icon }: { children: ReactNode; icon: boolean }) {
  return (
    <>
      {/* chrome sheen on hover */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 -translate-x-full bg-[linear-gradient(100deg,transparent_20%,rgba(255,255,255,0.35)_50%,transparent_80%)] transition-transform duration-[900ms] ease-out-expo group-hover/btn:translate-x-full"
      />
      <span className="relative">{children}</span>
      {icon && (
        <span className="relative -mr-1 grid size-6 place-items-center overflow-hidden">
          <ArrowUpRight
            aria-hidden
            className="size-[1.05rem] transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-5 group-hover/btn:-translate-y-5"
            strokeWidth={1.75}
          />
          <ArrowUpRight
            aria-hidden
            className="absolute size-[1.05rem] -translate-x-5 translate-y-5 transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-0 group-hover/btn:translate-y-0"
            strokeWidth={1.75}
          />
        </span>
      )}
    </>
  );
}

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: boolean;
  magnetic?: boolean;
  className?: string;
};

/** Link styled as a button, with optional magnetic pull. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  icon = true,
  magnetic = true,
  className,
  external,
  ...rest
}: CommonProps & { href: string; external?: boolean; "aria-label"?: string }) {
  const magnet = useMagnet();
  const cls = cn(base, variants[variant], sizes[size], className);
  const inner = <Inner icon={icon}>{children}</Inner>;

  return (
    <motion.span
      className="inline-flex"
      style={magnetic ? magnet.style : undefined}
      onPointerMove={magnetic ? magnet.onPointerMove : undefined}
      onPointerLeave={magnetic ? magnet.onPointerLeave : undefined}
    >
      {external ? (
        <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...rest}>
          {inner}
        </a>
      ) : (
        <Link href={href} className={cls} {...rest}>
          {inner}
        </Link>
      )}
    </motion.span>
  );
}

/** Native button with the same styling (used by forms). */
export function Button({
  children,
  variant = "primary",
  size = "md",
  icon = true,
  magnetic = false,
  className,
  ...rest
}: CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const magnet = useMagnet();
  const ref = useRef<HTMLButtonElement>(null);
  return (
    <motion.span
      className="inline-flex"
      style={magnetic ? magnet.style : undefined}
      onPointerMove={magnetic ? magnet.onPointerMove : undefined}
      onPointerLeave={magnetic ? magnet.onPointerLeave : undefined}
    >
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], "disabled:cursor-not-allowed disabled:opacity-60", className)}
        {...rest}
      >
        <Inner icon={icon}>{children}</Inner>
      </button>
    </motion.span>
  );
}

/** Understated text link with an animated underline and arrow. */
export function ArrowLink({
  href,
  children,
  className,
  external,
  ...rest
}: { href: string; children: ReactNode; className?: string; external?: boolean; "aria-label"?: string }) {
  const cls = cn(
    "group/al inline-flex items-center gap-2 text-sm font-medium text-paper/80 transition-colors duration-300 hover:text-paper",
    className,
  );
  const inner = (
    <>
      <span className="relative">
        {children}
        <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-out-expo group-hover/al:origin-left group-hover/al:scale-x-100" />
      </span>
      <ArrowUpRight
        aria-hidden
        strokeWidth={1.75}
        className="size-4 transition-[transform,color] duration-500 ease-out-expo group-hover/al:translate-x-0.5 group-hover/al:-translate-y-0.5 group-hover/al:text-lime"
      />
    </>
  );
  return external ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...rest}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}
