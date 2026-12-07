/**
 * Global site configuration.
 *
 * Contact channels are only rendered when they are configured. Leave a value as
 * `null` until the real account exists — the site never shows placeholder links.
 * Values can also be supplied through environment variables (see `.env.example`).
 */

const env = (value: string | undefined) => (value && value.trim().length > 0 ? value.trim() : null);

export const site = {
  name: "100studios",
  tagline: "Ideas. Built for the Future.",
  motto: "Build. Innovate. Grow.",
  description:
    "100studios is an independent digital agency designing and developing modern websites, web applications and digital experiences that help businesses move forward.",
  url: env(process.env.NEXT_PUBLIC_SITE_URL) ?? "http://localhost:3000",
  locale: "en_US",

  contact: {
    email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL) ?? "studios100@outlook.com",
  },

  socials: {
    // Handle taken from the 100studios brand material ("DM @100studios").
    instagram: env(process.env.NEXT_PUBLIC_INSTAGRAM_URL) ?? "https://www.instagram.com/100studios",
    github: env(process.env.NEXT_PUBLIC_GITHUB_URL) ?? "https://github.com/RonBerisha",
    linkedin: env(process.env.NEXT_PUBLIC_LINKEDIN_URL) ?? "https://www.linkedin.com/in/ron-berisha-297ba0340/",
  },
} as const;

export type SocialKey = keyof typeof site.socials;

export const socialLabels: Record<SocialKey, string> = {
  instagram: "Instagram",
  github: "GitHub",
  linkedin: "LinkedIn",
};

/** Configured social links only, in display order. */
export function getSocialLinks() {
  return (Object.keys(site.socials) as SocialKey[])
    .map((key) => ({ key, label: socialLabels[key], href: site.socials[key] }))
    .filter((s): s is { key: SocialKey; label: string; href: string } => Boolean(s.href));
}

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
