import type { ServiceGlyphName } from "@/content/services";
import { cn } from "@/lib/cn";

/**
 * Custom line glyphs for each service. One element per glyph carries the chrome gradient;
 * strokes redraw on hover of the nearest `.group` (see .glyph-draw in globals.css).
 */
export function ServiceGlyph({ name, className }: { name: ServiceGlyphName; className?: string }) {
  const id = `glyph-${name}`;
  return (
    <svg viewBox="0 0 64 64" fill="none" className={cn("glyph size-14", className)} aria-hidden>
      <defs>
        <linearGradient id={`${id}-c`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor="#8a8d93" />
          <stop offset="0.55" stopColor="#2a2b2e" />
          <stop offset="1" stopColor="#d4d6da" />
        </linearGradient>
      </defs>
      <g stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        {name === "website" && (
          <>
            <rect className="glyph-draw" x="6" y="12" width="52" height="40" rx="3" pathLength={1} />
            <path className="glyph-draw" d="M6 20h52" pathLength={1} />
            <circle cx="11" cy="16" r="0.9" fill="currentColor" stroke="none" />
            <circle cx="15" cy="16" r="0.9" fill="currentColor" stroke="none" />
            <rect x="12" y="26" width="22" height="4" rx="1" fill={`url(#${id}-c)`} stroke="none" />
            <path className="glyph-draw" d="M12 35h16M12 39h12" pathLength={1} />
            <rect className="glyph-draw" x="38" y="26" width="14" height="20" rx="1.5" pathLength={1} />
          </>
        )}
        {name === "commerce" && (
          <>
            <path className="glyph-draw" d="M14 22h36l-3 32H17z" pathLength={1} />
            <path className="glyph-draw" d="M24 26v-6a8 8 0 0 1 16 0v6" pathLength={1} />
            <rect x="26" y="34" width="12" height="12" rx="2" transform="rotate(45 32 40)" fill={`url(#${id}-c)`} stroke="none" />
          </>
        )}
        {name === "application" && (
          <>
            <rect className="glyph-draw" x="8" y="10" width="48" height="44" rx="3" pathLength={1} />
            <path className="glyph-draw" d="M22 10v44M22 22h34" pathLength={1} />
            <path className="glyph-draw" d="M13 16h4M13 28h4M13 34h4M13 40h4" pathLength={1} />
            <rect x="28" y="28" width="11" height="9" rx="1.5" fill={`url(#${id}-c)`} stroke="none" />
            <rect className="glyph-draw" x="43" y="28" width="8" height="20" rx="1.5" pathLength={1} />
            <rect className="glyph-draw" x="28" y="41" width="11" height="7" rx="1.5" pathLength={1} />
          </>
        )}
        {name === "interface" && (
          <>
            <rect className="glyph-draw" x="6" y="8" width="38" height="30" rx="3" pathLength={1} />
            <rect className="glyph-draw" x="18" y="20" width="38" height="30" rx="3" pathLength={1} />
            <circle cx="30" cy="32" r="4.5" fill={`url(#${id}-c)`} stroke="none" />
            <path className="glyph-draw" d="M38 30h12M38 35h8" pathLength={1} />
            <path d="M44 44l10 4-4 1.6-1.6 4z" fill="currentColor" stroke="none" />
          </>
        )}
        {name === "solutions" && (
          <>
            <circle className="glyph-draw" cx="32" cy="32" r="8" pathLength={1} />
            <circle cx="32" cy="32" r="4" fill={`url(#${id}-c)`} stroke="none" />
            <circle className="glyph-draw" cx="12" cy="14" r="4" pathLength={1} />
            <circle className="glyph-draw" cx="52" cy="14" r="4" pathLength={1} />
            <circle className="glyph-draw" cx="12" cy="50" r="4" pathLength={1} />
            <circle className="glyph-draw" cx="52" cy="50" r="4" pathLength={1} />
            <path className="glyph-draw" d="M15 17l11 9M49 17l-11 9M15 47l11-9M49 47l-11-9" pathLength={1} />
          </>
        )}
      </g>
    </svg>
  );
}
