"use client";

import { motion } from "framer-motion";
import { useId } from "react";
import { cn } from "@/lib/cn";

/**
 * Lightweight SVG chrome arcs (no WebGL) for secondary sections.
 * Each band is a true annulus segment shaded with a radial gradient across its width
 * (a tube-like cross-section) and a soft falloff toward both ends. Static after a one-time
 * entrance, so it costs nothing per frame.
 */

const C = { x: 1450, y: 1150 };

type Band = { r0: number; r1: number; a0: number; a1: number; opacity: number };

const bands: Band[] = [
  { r0: 1010, r1: 1120, a0: 182, a1: 268, opacity: 1 },
  { r0: 760, r1: 800, a0: 186, a1: 264, opacity: 0.85 },
  { r0: 1240, r1: 1252, a0: 190, a1: 262, opacity: 0.6 },
];

function pt(r: number, deg: number) {
  const a = (deg * Math.PI) / 180;
  return `${(C.x + r * Math.cos(a)).toFixed(1)} ${(C.y + r * Math.sin(a)).toFixed(1)}`;
}

function annulus({ r0, r1, a0, a1 }: Band) {
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M ${pt(r1, a0)} A ${r1} ${r1} 0 ${large} 1 ${pt(r1, a1)} L ${pt(r0, a1)} A ${r0} ${r0} 0 ${large} 0 ${pt(r0, a0)} Z`;
}

export function ChromeArcs({ className, flip = false }: { className?: string; flip?: boolean }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");

  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMaxYMid slice"
      className={cn("pointer-events-none", flip && "-scale-x-100", className)}
    >
      <defs>
        {bands.map((b, i) => {
          const R = b.r1;
          const o = (r: number) => (r / R).toFixed(4);
          const w = b.r1 - b.r0;
          return (
            <radialGradient key={i} id={`${id}-r${i}`} gradientUnits="userSpaceOnUse" cx={C.x} cy={C.y} r={R}>
              <stop offset={o(b.r0)} stopColor="#0b0b0c" />
              <stop offset={o(b.r0 + w * 0.18)} stopColor="#56585d" />
              <stop offset={o(b.r0 + w * 0.36)} stopColor="#f6f7f9" />
              <stop offset={o(b.r0 + w * 0.5)} stopColor="#9b9ea4" />
              <stop offset={o(b.r0 + w * 0.7)} stopColor="#141415" />
              <stop offset={o(b.r0 + w * 0.9)} stopColor="#6c6f74" />
              <stop offset="1" stopColor="#d9dbdf" />
            </radialGradient>
          );
        })}
        <linearGradient id={`${id}-travel`} gradientUnits="userSpaceOnUse" x1="200" y1="900" x2="1300" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.85" />
          <stop offset="0.3" stopColor="#000" stopOpacity="0" />
          <stop offset="0.62" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.85" />
        </linearGradient>
      </defs>

      <motion.g
        initial={{ rotate: -6, opacity: 0 }}
        whileInView={{ rotate: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
        style={{ originX: `${C.x}px`, originY: `${C.y}px` }}
      >
        {bands.map((b, i) => (
          <g key={i} opacity={b.opacity}>
            <path d={annulus(b)} fill={`url(#${id}-r${i})`} />
            {/* travelling falloff: darkens the band except where the light currently is */}
            <path d={annulus(b)} fill={`url(#${id}-travel)`} />
          </g>
        ))}
      </motion.g>
    </svg>
  );
}
