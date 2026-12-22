import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { PreviewVariant, Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import { CoverVideo } from "@/components/visuals/CoverVideo";

/**
 * Coded project previews.
 * Every measurement is in container-query units (cqw) so the mock scales exactly like a
 * screenshot at any size. When a project has a `video` (screen recording) or `cover` image, that is shown instead.
 */

const u = (n: number) => `${n}cqw`;
const fs = (n: number): CSSProperties => ({ fontSize: u(n) });

export function ProjectPreview({
  project,
  className,
  zoom,
  chrome = true,
  priority = false,
}: {
  project: Pick<Project, "preview" | "cover" | "title" | "video"> & { links?: Project["links"] };
  className?: string;
  /** Render a magnified crop of the preview (for case-study detail shots). */
  zoom?: { scale: number; origin: string };
  /** Show the browser window bar. */
  chrome?: boolean;
  priority?: boolean;
}) {
  return (
    <div
      className={cn(
        "@container relative isolate w-full overflow-hidden rounded-[0.9cqw] border border-white/12 bg-graphite",
        className,
      )}
      role="img"
      aria-label={`${project.title} — interface preview`}
    >
      {chrome && (
        <div
          className="relative z-10 flex items-center border-b border-white/10 bg-[#0d0d0d]"
          style={{ height: u(3.2), gap: u(1.2), paddingInline: u(1.4) }}
        >
          <div className="flex" style={{ gap: u(0.6) }}>
            {[0.3, 0.2, 0.12].map((o) => (
              <span key={o} className="rounded-full" style={{ width: u(0.8), height: u(0.8), background: `rgba(255,255,255,${o})` }} />
            ))}
          </div>
          <div
            className="mx-auto rounded-full bg-white/[0.06] text-center font-mono text-white/55"
            style={{ ...fs(0.85), width: "36%", paddingBlock: u(0.35) }}
          >
            {hostLabel(project)}
          </div>
          <div style={{ width: u(3.4) }} />
        </div>
      )}
      <div className="relative aspect-[16/10] overflow-hidden">
        <div
          className="absolute inset-0"
          style={zoom ? { transform: `scale(${zoom.scale})`, transformOrigin: zoom.origin } : undefined}
        >
          {project.video && !zoom ? (
            <CoverVideo src={project.video.src} poster={project.video.poster} label={project.video.alt} eager={priority} />
          ) : project.cover ? (
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover object-top"
              preload={priority}
            />
          ) : project.preview ? (
            <Mock variant={project.preview} />
          ) : null}
        </div>
      </div>
    </div>
  );
}

/** Address shown in the mock browser bar: the real host when the project is live. */
function hostLabel(project: { title: string; links?: Project["links"] }) {
  if (project.links?.live) {
    try {
      return new URL(project.links.live).host;
    } catch {
      /* fall through to the concept label */
    }
  }
  return `${project.title.toLowerCase().replace(/[^a-z0-9]+/g, "")}.concept`;
}

function Mock({ variant }: { variant: PreviewVariant }) {
  switch (variant) {
    case "automotive":
      return <Automotive />;
    case "clinic":
      return <Clinic />;
    case "commerce":
      return <Commerce />;
    case "campus":
      return <Campus />;
    case "architecture":
      return <Architecture />;
    case "analytics":
      return <Analytics />;
  }
}

/* ─────────────────────────── shared bits ─────────────────────────── */

function Pill({ children, solid, style }: { children: ReactNode; solid?: boolean; style?: CSSProperties }) {
  return (
    <span
      className={cn("inline-flex items-center rounded-full font-medium", solid ? "bg-white text-black" : "border border-white/25 text-white/80")}
      style={{ ...fs(0.95), paddingInline: u(1.3), paddingBlock: u(0.55), ...style }}
    >
      {children}
    </span>
  );
}

/* ─────────────────────────── Aurelia Motors ─────────────────────────── */

function CarSilhouette({ id, className }: { id: string; className?: string }) {
  const body =
    "M12 78 C12 70 18 65 34 62 L104 55 C134 42 170 33 210 31 C250 30 284 39 314 53 L362 58 C380 60 390 66 392 74 L392 83 C392 86 390 88 387 88 L16 88 C13 88 12 86 12 84 Z";
  return (
    <svg viewBox="0 0 404 150" className={className} aria-hidden>
      <defs>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d6d8dc" />
          <stop offset="0.28" stopColor="#6e7176" />
          <stop offset="0.5" stopColor="#18191b" />
          <stop offset="0.66" stopColor="#3c3e42" />
          <stop offset="0.8" stopColor="#0d0d0e" />
          <stop offset="1" stopColor="#050505" />
        </linearGradient>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0a0a0b" />
          <stop offset="0.55" stopColor="#2b2c2f" />
          <stop offset="0.62" stopColor="#0a0a0b" />
        </linearGradient>
        <linearGradient id={`${id}-sheen`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.22" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${id}-mask`}>
          <rect x="0" y="88" width="404" height="62" fill={`url(#${id}-fade)`} />
        </mask>
      </defs>
      {/* floor reflection */}
      <g mask={`url(#${id}-mask)`}>
        <g transform="translate(0 176) scale(1 -1)">
          <path d={body} fill={`url(#${id}-body)`} />
        </g>
      </g>
      <ellipse cx="202" cy="88" rx="196" ry="3.5" fill="#000" opacity="0.9" />
      <path d={body} fill={`url(#${id}-body)`} />
      <path d="M124 54 C148 42 178 36 210 36 C238 36 262 42 286 53 Z" fill={`url(#${id}-glass)`} />
      <path d="M206 36 L203 54" stroke="#000" strokeWidth="2" />
      <path d="M34 63 C120 56 270 54 384 63" fill="none" stroke={`url(#${id}-sheen)`} strokeWidth="1.2" />
      <path d="M104 55 C134 42 170 33 210 31 C250 30 284 39 314 53" fill="none" stroke={`url(#${id}-sheen)`} strokeWidth="1" opacity="0.8" />
      <path d="M372 63 L388 66" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity="0.9" />
      {[90, 318].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="82" r="21" fill="#030303" />
          <circle cx={cx} cy="82" r="15" fill="#0c0c0d" stroke="#8d9096" strokeWidth="1.4" />
          {[0, 72, 144, 216, 288].map((a) => (
            <path key={a} d={`M${cx} 82 L${cx + 13 * Math.cos((a * Math.PI) / 180)} ${82 + 13 * Math.sin((a * Math.PI) / 180)}`} stroke="#6b6e73" strokeWidth="1.6" />
          ))}
          <circle cx={cx} cy="82" r="3" fill="#c9ccd1" />
        </g>
      ))}
    </svg>
  );
}

function Automotive() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_60%_70%,#2a2b2e_0%,#0b0b0c_55%,#000_100%)] text-white">
      {/* showroom light */}
      <div className="absolute bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.12),transparent_65%)]" style={{ left: "38%", top: "18%", width: "60%", height: "60%" }} />
      <div className="absolute inset-x-0 bg-gradient-to-r from-transparent via-white/20 to-transparent" style={{ top: "70.5%", height: 1 }} />
      <nav className="absolute inset-x-0 top-0 flex items-center justify-between" style={{ padding: `${u(2)} ${u(3)}` }}>
        <span className="font-semibold tracking-[0.45em]" style={fs(1.2)}>
          AURELIA
        </span>
        <div className="flex text-white/60" style={{ ...fs(0.95), gap: u(2.4) }}>
          <span className="text-white">Collection</span>
          <span>Brands</span>
          <span>Showroom</span>
          <span>Contact</span>
        </div>
        <Pill solid>Book a viewing</Pill>
      </nav>
      <div className="absolute" style={{ left: u(3), top: u(9.5) }}>
        <p className="font-mono uppercase tracking-[0.3em] text-white/50" style={fs(0.8)}>
          Curated performance
        </p>
        <p className="font-semibold leading-[0.95] tracking-[-0.04em]" style={{ ...fs(5.6), marginTop: u(1) }}>
          The
          <br />
          collection.
        </p>
        <p className="text-white/55" style={{ ...fs(1.05), marginTop: u(1.4), maxWidth: u(26) }}>
          Hand-picked vehicles, presented with the calm of a private showroom.
        </p>
      </div>
      <div className="absolute" style={{ right: u(3), top: u(20), width: u(58) }}>
        <CarSilhouette id="aur-main" className="w-full" />
      </div>
      <div className="absolute inset-x-0 bottom-0 grid grid-cols-4 border-t border-white/10" style={{ gap: 1 }}>
        {["Coupe", "Grand Tourer", "Roadster", "Saloon"].map((t, i) => (
          <div key={t} className="border-r border-white/10 last:border-r-0" style={{ padding: `${u(1.4)} ${u(3)}` }}>
            <p className="font-mono text-white/55" style={fs(0.75)}>
              0{i + 1}
            </p>
            <p className="font-medium" style={{ ...fs(1.05), marginTop: u(0.3) }}>
              {t}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────── Dentra Clinic OS ─────────────────────────── */

function Clinic() {
  const chairs = ["Chair 1", "Chair 2", "Chair 3", "Chair 4"];
  const appts: { c: number; s: number; l: number; t: string; strong?: boolean }[] = [
    { c: 0, s: 0, l: 2, t: "Check-up", strong: true },
    { c: 0, s: 3, l: 3, t: "Implant consult" },
    { c: 1, s: 1, l: 2, t: "Cleaning" },
    { c: 1, s: 4, l: 2, t: "Whitening", strong: true },
    { c: 2, s: 0, l: 3, t: "Root canal" },
    { c: 2, s: 4, l: 1, t: "X-ray" },
    { c: 3, s: 2, l: 2, t: "Orthodontics", strong: true },
  ];
  return (
    <div className="absolute inset-0 flex bg-[#0b0b0b] text-white">
      <aside className="flex flex-col items-center border-r border-white/10 bg-[#080808]" style={{ width: u(5.5), paddingBlock: u(2), gap: u(2.2) }}>
        <span className="grid place-items-center rounded-[0.5cqw] bg-white font-bold text-black" style={{ ...fs(1.1), width: u(2.6), height: u(2.6) }}>
          D
        </span>
        {[1, 0.5, 0.35, 0.35, 0.35].map((o, i) => (
          <span key={i} className="rounded-[0.4cqw]" style={{ width: u(2), height: u(2), border: `1px solid rgba(255,255,255,${o})`, background: i === 0 ? "rgba(255,255,255,0.12)" : undefined }} />
        ))}
      </aside>
      <div className="flex flex-1 flex-col" style={{ padding: u(2.4), gap: u(1.8) }}>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-mono uppercase tracking-[0.2em] text-white/55" style={fs(0.75)}>
              Thursday
            </p>
            <p className="font-semibold tracking-[-0.03em]" style={fs(2.4)}>
              Today&apos;s schedule
            </p>
          </div>
          <div className="flex items-center" style={{ gap: u(1) }}>
            <span className="rounded-full border border-white/15 text-white/55" style={{ ...fs(0.85), padding: `${u(0.6)} ${u(4)} ${u(0.6)} ${u(1.2)}` }}>
              Search patients…
            </span>
            <Pill solid>New appointment</Pill>
          </div>
        </div>
        <div className="grid grid-cols-4" style={{ gap: u(1) }}>
          {[
            ["Appointments", "18"],
            ["Checked in", "7"],
            ["Waiting", "2"],
            ["Free slots", "5"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-[0.6cqw] border border-white/10 bg-white/[0.03]" style={{ padding: u(1.2) }}>
              <p className="text-white/55" style={fs(0.8)}>
                {k}
              </p>
              <p className="font-semibold tracking-[-0.03em]" style={{ ...fs(2), marginTop: u(0.2) }}>
                {v}
              </p>
            </div>
          ))}
        </div>
        <div className="relative flex-1 rounded-[0.6cqw] border border-white/10">
          <div className="grid grid-cols-[6cqw_repeat(4,1fr)] border-b border-white/10 text-white/50" style={fs(0.8)}>
            <span />
            {chairs.map((c) => (
              <span key={c} style={{ padding: u(0.8) }}>
                {c}
              </span>
            ))}
          </div>
          <div className="relative grid grid-cols-[6cqw_repeat(4,1fr)]" style={{ height: "calc(100% - 2.6cqw)" }}>
            <div className="flex flex-col justify-between font-mono text-white/55" style={{ ...fs(0.7), padding: u(0.8) }}>
              {["09:00", "10:00", "11:00", "12:00", "13:00", "14:00"].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            {chairs.map((c, ci) => (
              <div key={c} className="relative border-l border-white/[0.07]">
                {appts
                  .filter((a) => a.c === ci)
                  .map((a) => (
                    <div
                      key={a.t}
                      className={cn("absolute rounded-[0.4cqw]", a.strong ? "bg-white text-black" : "border border-white/20 bg-white/[0.07] text-white")}
                      style={{ top: `${(a.s / 6) * 100 + 1}%`, height: `${(a.l / 6) * 100 - 2}%`, left: u(0.5), right: u(0.5), padding: u(0.6) }}
                    >
                      <p className="font-medium" style={fs(0.85)}>
                        {a.t}
                      </p>
                    </div>
                  ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── Forma Store ─────────────────────────── */

function Chair({ className, tone = "#111" }: { className?: string; tone?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <ellipse cx="50" cy="92" rx="30" ry="3" fill="#000" opacity="0.12" />
      <path d="M30 18 Q30 12 36 12 L64 12 Q70 12 70 18 L68 52 L32 52 Z" fill={tone} />
      <rect x="26" y="52" width="48" height="9" rx="3" fill={tone} />
      <path d="M31 61 L27 90 M69 61 L73 90 M38 61 L36 82 M62 61 L64 82" stroke={tone} strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

function Lamp({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path d="M30 40 Q50 8 70 40 Z" fill="#1a1a1a" />
      <path d="M50 40 L50 88" stroke="#1a1a1a" strokeWidth="2.4" />
      <ellipse cx="50" cy="90" rx="14" ry="3.5" fill="#1a1a1a" />
    </svg>
  );
}

function Commerce() {
  return (
    <div className="absolute inset-0 bg-[#f3f3f1] text-black">
      <nav className="flex items-center justify-between border-b border-black/10" style={{ padding: `${u(1.8)} ${u(3)}` }}>
        <div className="flex text-black/60" style={{ ...fs(0.95), gap: u(2) }}>
          <span className="text-black">Shop</span>
          <span>Rooms</span>
          <span>Journal</span>
        </div>
        <span className="font-semibold tracking-[0.5em]" style={fs(1.3)}>
          FORMA
        </span>
        <div className="flex items-center text-black/60" style={{ ...fs(0.95), gap: u(2) }}>
          <span>Search</span>
          <span className="rounded-full bg-black text-white" style={{ padding: `${u(0.4)} ${u(1.1)}` }}>
            Cart · 2
          </span>
        </div>
      </nav>
      <div className="grid h-[calc(100%-5.2cqw)] grid-cols-[1.15fr_1fr]">
        <div className="relative bg-[linear-gradient(160deg,#e4e4e1,#d2d2ce)]">
          <Chair className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[46%]" tone="#151515" />
          <div className="absolute" style={{ left: u(2.4), bottom: u(2.4) }}>
            <p className="font-mono uppercase tracking-[0.25em] text-black/60" style={fs(0.75)}>
              New — Oak &amp; steel
            </p>
            <p className="font-semibold tracking-[-0.04em]" style={{ ...fs(3.4), lineHeight: 1 }}>
              Linea Chair
            </p>
          </div>
        </div>
        <div className="flex flex-col" style={{ padding: u(2.4), gap: u(1.6) }}>
          <div className="flex" style={{ gap: u(0.8) }}>
            {["All", "Seating", "Lighting", "Tables"].map((c, i) => (
              <span
                key={c}
                className={cn("rounded-full border", i === 0 ? "border-black bg-black text-white" : "border-black/15 text-black/60")}
                style={{ ...fs(0.85), padding: `${u(0.35)} ${u(1.1)}` }}
              >
                {c}
              </span>
            ))}
          </div>
          <div className="grid flex-1 grid-cols-2" style={{ gap: u(1.4) }}>
            {[
              { n: "Linea Chair", p: "€640", k: "chair" },
              { n: "Halo Lamp", p: "€290", k: "lamp" },
              { n: "Mono Stool", p: "€320", k: "chair" },
              { n: "Arc Lamp", p: "€410", k: "lamp" },
            ].map((item, i) => (
              <div key={item.n} className="flex flex-col">
                <div className={cn("relative flex-1 rounded-[0.3cqw]", i % 3 === 0 ? "bg-[#e3e3df]" : "bg-[#e9e9e6]")}>
                  {item.k === "chair" ? (
                    <Chair className="absolute inset-[12%]" tone={i === 2 ? "#4a4a4a" : "#151515"} />
                  ) : (
                    <Lamp className="absolute inset-[12%]" />
                  )}
                </div>
                <div className="flex justify-between" style={{ ...fs(0.9), marginTop: u(0.6) }}>
                  <span>{item.n}</span>
                  <span className="text-black/60">{item.p}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── Campus Deals ─────────────────────────── */

function Campus() {
  const pins = [
    { x: 58, y: 34, label: "−20%", active: true },
    { x: 70, y: 58, label: "−15%" },
    { x: 46, y: 64, label: "2 for 1" },
    { x: 82, y: 30, label: "−10%" },
    { x: 64, y: 78, label: "−25%" },
  ];
  return (
    <div className="absolute inset-0 bg-[#0d0d0d] text-white">
      {/* map */}
      <svg className="absolute inset-0 size-full" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <rect width="160" height="100" fill="#101011" />
        <path d="M0 70 C40 66 70 52 160 58" stroke="#1d1d20" strokeWidth="7" fill="none" />
        <g stroke="#26262a" strokeWidth="0.8" fill="none">
          {Array.from({ length: 14 }).map((_, i) => (
            <path key={`v${i}`} d={`M${12 * i + 4} 0 L${12 * i - 6} 100`} />
          ))}
          {Array.from({ length: 9 }).map((_, i) => (
            <path key={`h${i}`} d={`M0 ${12 * i + 3} L160 ${12 * i + 9}`} />
          ))}
        </g>
        <g stroke="#3a3a40" strokeWidth="1.8" fill="none">
          <path d="M40 0 C60 30 90 40 160 44" />
          <path d="M0 40 C50 45 80 80 110 100" />
        </g>
        <rect x="96" y="12" width="16" height="10" rx="1.5" fill="#17181a" />
        <rect x="122" y="66" width="20" height="14" rx="1.5" fill="#17181a" />
      </svg>
      {pins.map((p) => (
        <div key={p.label + p.x} className="absolute -translate-x-1/2 -translate-y-full" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
          <span
            className={cn("block rounded-full font-semibold shadow-[0_0.6cqw_1.6cqw_rgba(0,0,0,0.6)]", p.active ? "bg-white text-black" : "border border-white/30 bg-black/80 text-white")}
            style={{ ...fs(0.85), padding: `${u(0.35)} ${u(0.9)}` }}
          >
            {p.label}
          </span>
        </div>
      ))}
      <div className="absolute rounded-full border-[0.25cqw] border-white bg-white/30" style={{ left: "54%", top: "47%", width: u(1.4), height: u(1.4) }} />
      {/* side panel */}
      <div className="absolute bottom-[3cqw] left-[3cqw] top-[3cqw] flex flex-col rounded-[0.9cqw] border border-white/12 bg-black/85" style={{ width: u(30), padding: u(1.8), gap: u(1.2) }}>
        <div className="flex items-center justify-between">
          <span className="font-semibold tracking-[-0.02em]" style={fs(1.4)}>
            Campus Deals
          </span>
          <span className="font-mono text-white/55" style={fs(0.75)}>
            NEARBY
          </span>
        </div>
        <span className="rounded-full bg-white/[0.07] text-white/55" style={{ ...fs(0.85), padding: `${u(0.6)} ${u(1.2)}` }}>
          Search coffee, tech, gyms…
        </span>
        <div className="flex flex-wrap" style={{ gap: u(0.5) }}>
          {["Food", "Tech", "Fitness", "Culture"].map((c, i) => (
            <span key={c} className={cn("rounded-full border", i === 0 ? "border-white bg-white text-black" : "border-white/20 text-white/60")} style={{ ...fs(0.75), padding: `${u(0.25)} ${u(0.9)}` }}>
              {c}
            </span>
          ))}
        </div>
        <div className="flex flex-1 flex-col" style={{ gap: u(0.8) }}>
          {[
            ["Roastery Lab", "−20% on all drinks", "350 m"],
            ["Byte Repair", "−15% screen repair", "600 m"],
            ["Studio Gym", "2 for 1 day pass", "800 m"],
          ].map(([n, d, m], i) => (
            <div key={n} className={cn("flex items-center rounded-[0.5cqw] border", i === 0 ? "border-white/40 bg-white/[0.06]" : "border-white/10")} style={{ padding: u(0.9), gap: u(1) }}>
              <span className="shrink-0 rounded-[0.4cqw] bg-[linear-gradient(135deg,#5a5a5f,#1b1b1d)]" style={{ width: u(3.2), height: u(3.2) }} />
              <div className="min-w-0 flex-1">
                <p className="font-medium" style={fs(0.95)}>
                  {n}
                </p>
                <p className="text-white/50" style={fs(0.8)}>
                  {d}
                </p>
              </div>
              <span className="font-mono text-white/55" style={fs(0.75)}>
                {m}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── Atelier Noir ─────────────────────────── */

function Building({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 160" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <defs>
        <linearGradient id="arch-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a3b3e" />
          <stop offset="1" stopColor="#0d0d0e" />
        </linearGradient>
        <linearGradient id="arch-face" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#d9dadc" />
          <stop offset="1" stopColor="#8e9095" />
        </linearGradient>
        <linearGradient id="arch-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3c3d40" />
          <stop offset="1" stopColor="#1a1a1c" />
        </linearGradient>
      </defs>
      <rect width="200" height="160" fill="url(#arch-sky)" />
      <polygon points="40,70 120,58 120,140 40,140" fill="url(#arch-face)" />
      <polygon points="120,58 165,72 165,140 120,140" fill="url(#arch-side)" />
      <polygon points="60,40 140,30 140,62 60,72" fill="#f1f1f2" />
      <polygon points="140,30 175,42 175,72 140,62" fill="#4a4b4f" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={50 + i * 17} y="88" width="9" height="40" fill="#0c0c0d" opacity="0.85" />
      ))}
      <rect y="140" width="200" height="20" fill="#0a0a0b" />
      <rect y="140" width="200" height="0.8" fill="#fff" opacity="0.25" />
    </svg>
  );
}

function Architecture() {
  const rows = [
    ["Casa Linea", "Residential", "2025"],
    ["Pavilion 04", "Cultural", "2024"],
    ["North Terrace", "Mixed use", "2024"],
    ["Studio Vale", "Workplace", "2023"],
    ["House Monolith", "Residential", "2022"],
  ];
  return (
    <div className="absolute inset-0 grid grid-cols-[1fr_1.05fr] bg-[#0a0a0a] text-white">
      <div className="flex flex-col justify-between" style={{ padding: u(3) }}>
        <div className="flex items-center justify-between">
          <span className="font-semibold tracking-[0.35em]" style={fs(1)}>
            ATELIER NOIR
          </span>
          <span className="font-mono text-white/55" style={fs(0.75)}>
            INDEX / 05
          </span>
        </div>
        <ul>
          {rows.map(([n, t, y], i) => (
            <li key={n} className={cn("flex items-baseline justify-between border-t border-white/10", i === 0 ? "text-white" : "text-white/55")} style={{ paddingBlock: u(0.9) }}>
              <span className="font-semibold tracking-[-0.04em]" style={fs(2.5)}>
                {n}
              </span>
              <span className="font-mono" style={fs(0.75)}>
                {t} — {y}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="relative">
        <Building className="absolute inset-0 size-full" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/80 to-transparent" style={{ padding: u(2.4) }}>
          <div>
            <p className="font-mono text-white/50" style={fs(0.75)}>
              01 — RESIDENTIAL
            </p>
            <p className="font-semibold tracking-[-0.03em]" style={fs(1.8)}>
              Casa Linea
            </p>
          </div>
          <Pill>View project</Pill>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── Pulse Analytics ─────────────────────────── */

function Analytics() {
  const line = "M0 70 C 20 62, 30 66, 45 52 S 70 40, 85 44 S 110 30, 125 26 S 150 34, 165 20 S 190 12, 200 10";
  const bars = [38, 52, 44, 66, 58, 74, 62, 81, 70, 88, 77, 92];
  return (
    <div className="absolute inset-0 flex flex-col bg-[#0c0c0c] text-white" style={{ padding: u(2.4), gap: u(1.6) }}>
      <div className="flex items-center justify-between">
        <div className="flex items-center" style={{ gap: u(1) }}>
          <span className="rounded-full bg-[conic-gradient(from_200deg,#fff,#555,#fff)]" style={{ width: u(2), height: u(2) }} />
          <span className="font-semibold tracking-[-0.02em]" style={fs(1.3)}>
            Pulse
          </span>
          <span className="text-white/55" style={fs(1)}>
            / Overview
          </span>
        </div>
        <div className="flex rounded-full border border-white/12 text-white/50" style={{ ...fs(0.8), padding: u(0.25) }}>
          {["24h", "7d", "30d", "12m"].map((r, i) => (
            <span key={r} className={cn("rounded-full", i === 2 && "bg-white text-black")} style={{ padding: `${u(0.3)} ${u(1)}` }}>
              {r}
            </span>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-4" style={{ gap: u(1) }}>
        {[
          ["Sessions", "48.2k", "M0 14 L10 10 L20 12 L30 6 L40 8 L50 2"],
          ["Avg. duration", "3m 12s", "M0 10 L10 12 L20 8 L30 9 L40 5 L50 6"],
          ["Bounce rate", "31.4%", "M0 4 L10 6 L20 5 L30 9 L40 8 L50 12"],
          ["Conversions", "2.9%", "M0 13 L10 12 L20 9 L30 10 L40 4 L50 3"],
        ].map(([k, v, d]) => (
          <div key={k} className="rounded-[0.6cqw] border border-white/10 bg-white/[0.025]" style={{ padding: u(1.2) }}>
            <p className="text-white/55" style={fs(0.8)}>
              {k}
            </p>
            <div className="flex items-end justify-between">
              <p className="font-semibold tracking-[-0.03em]" style={fs(1.9)}>
                {v}
              </p>
              <svg viewBox="0 0 50 16" style={{ width: u(5) }} aria-hidden>
                <path d={d} fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.2" />
              </svg>
            </div>
          </div>
        ))}
      </div>
      <div className="grid flex-1 grid-cols-[2fr_1fr]" style={{ gap: u(1) }}>
        <div className="relative rounded-[0.6cqw] border border-white/10" style={{ padding: u(1.4) }}>
          <p className="text-white/60" style={fs(0.9)}>
            Traffic
          </p>
          <svg viewBox="0 0 200 80" preserveAspectRatio="none" className="absolute inset-x-[1.4cqw] bottom-[1.4cqw] top-[4cqw] h-[calc(100%-5.4cqw)] w-[calc(100%-2.8cqw)]" aria-hidden>
            <defs>
              <linearGradient id="pulse-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fff" stopOpacity="0.22" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[20, 40, 60].map((y) => (
              <line key={y} x1="0" x2="200" y1={y} y2={y} stroke="#fff" strokeOpacity="0.06" />
            ))}
            <path d={`${line} L200 80 L0 80 Z`} fill="url(#pulse-fill)" />
            <path d={line} fill="none" stroke="#fff" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
            <path d="M0 74 C 30 70, 60 64, 90 62 S 150 50, 200 44" fill="none" stroke="#fff" strokeOpacity="0.3" strokeDasharray="3 3" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <div className="flex flex-col rounded-[0.6cqw] border border-white/10" style={{ padding: u(1.4) }}>
          <p className="text-white/60" style={fs(0.9)}>
            By month
          </p>
          <div className="flex flex-1 items-end" style={{ gap: u(0.45), marginTop: u(1) }}>
            {bars.map((h, i) => (
              <span key={i} className={cn("flex-1 rounded-t-[0.2cqw]", i === bars.length - 1 ? "bg-white" : "bg-white/25")} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
