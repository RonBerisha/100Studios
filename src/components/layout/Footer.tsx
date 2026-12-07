import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { getSocialLinks, navigation, site } from "@/content/site";

export function Footer() {
  const socials = getSocialLinks();

  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink">
      {/* soft chrome horizon */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.5),transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-[70rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-white/[0.05] blur-3xl"
      />

      <div className="shell relative grid gap-14 pb-10 pt-20 md:grid-cols-12 md:pt-28">
        <div className="md:col-span-6">
          <Link href="/" aria-label="100studios — home" className="inline-block">
            <Logo className="h-9 md:h-12" sizes="260px" />
          </Link>
          <p className="mt-8 font-mono text-[0.78rem] tracking-[0.42em] text-paper/80">
            BUILD.<span className="px-2" /> INNOVATE.<span className="px-2" /> GROW.
          </p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-paper/50">
            Independent digital agency creating websites, web applications and digital experiences.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="eyebrow mb-6">Navigate</h2>
          <ul className="space-y-3">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-paper/70 transition-colors hover:text-paper">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="eyebrow mb-6">Connect</h2>
          <ul className="space-y-3">
            {site.contact.email && (
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="inline-flex items-center gap-3 text-paper/70 transition-colors hover:text-paper"
                >
                  <SocialIcon name="email" />
                  {site.contact.email}
                </a>
              </li>
            )}
            {socials.map((s) => (
              <li key={s.key}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-paper/70 transition-colors hover:text-paper"
                >
                  <SocialIcon name={s.key} />
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <Link href="/contact" className="inline-flex items-center gap-3 text-paper/70 transition-colors hover:text-paper">
                <span aria-hidden className="grid size-[1.1rem] place-items-center">
                  <span className="size-1.5 rounded-full bg-paper/70" />
                </span>
                Project enquiry
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="shell relative flex flex-col gap-3 border-t border-line py-7 text-xs text-paper/55 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 100studios. All rights reserved.</p>
        <p className="font-mono uppercase tracking-[0.2em]">Ideas. Built for the Future.</p>
      </div>
    </footer>
  );
}
