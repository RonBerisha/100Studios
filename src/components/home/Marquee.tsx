const items = [
  "Website Development",
  "Web Applications",
  "UI/UX Design",
  "E-commerce",
  "Digital Solutions",
  "Creative Technology",
];

/** Infinite capability strip between hero and content. Decorative; content is listed elsewhere. */
export function Marquee() {
  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((item) => (
        <span key={item} className="flex items-center">
          <span className="px-8 text-[clamp(1.6rem,3.6vw,3.25rem)] font-semibold tracking-[-0.04em] text-paper/85 md:px-12">
            {item}
          </span>
          <svg viewBox="0 0 24 12" className="h-3 w-6 shrink-0 md:h-4 md:w-8" aria-hidden>
            <defs>
              <linearGradient id="mq-dot" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#fff" />
                <stop offset="0.5" stopColor="#6d7076" />
                <stop offset="1" stopColor="#e5e6e8" />
              </linearGradient>
            </defs>
            {/* echoes the slanted chrome dot of the logo */}
            <path d="M6 0h16a2 2 0 0 1 1.7 3l-4.6 8a2 2 0 0 1-1.7 1H2a2 2 0 0 1-1.7-3l4.6-8A2 2 0 0 1 6 0z" fill="url(#mq-dot)" />
          </svg>
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee relative overflow-hidden border-y border-line py-7 md:py-9" aria-hidden>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent md:w-48" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent md:w-48" />
      <div className="marquee-track flex w-max animate-marquee">
        {row}
        {row}
      </div>
    </div>
  );
}
