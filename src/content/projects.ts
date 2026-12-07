/**
 * Portfolio data.
 *
 * HOW TO ADD A PROJECT
 * 1. Add an object to `projects` below.
 * 2. Set `status` to "client" only for real, delivered client work you have permission to show.
 *    Use "concept" for self-initiated demonstration projects (shown as "Demo project").
 * 3. Real screenshots: put images in /public/projects/<slug>/ and set `cover` (and optionally `gallery`).
 *    When no `cover` is given, the coded preview chosen by `preview` is shown instead.
 * 4. Only set `links.live` / `links.github` to URLs that actually exist.
 */

export type ProjectCategory = "Website" | "Web App" | "E-commerce" | "UI/UX";

export type PreviewVariant = "automotive" | "clinic" | "commerce" | "campus" | "architecture" | "analytics";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  status: "concept" | "client";
  year: string;
  summary: string;
  overview: string;
  goals: string[];
  features: { title: string; text: string }[];
  stack: string[];
  role: string[];
  /** Coded mock-up shown only when there is no `cover` screenshot. */
  preview?: PreviewVariant;
  cover?: { src: string; alt: string };
  gallery?: { src: string; alt: string }[];
  links: { live: string | null; github: string | null };
};

export const projectCategories: ProjectCategory[] = ["Website", "Web App", "E-commerce", "UI/UX"];

export const projects: Project[] = [
  {
    slug: "argent-detailing",
    title: "ARGENT Detailing",
    category: "Website",
    status: "concept",
    year: "2026",
    summary: "A premium website for an automotive detailing atelier, with online booking.",
    overview:
      "A demonstration website for a high-end car detailing studio in Prishtina. Paint correction, ceramic coating and full details are presented with the precision of the work itself, and every page leads to a short booking request.",
    goals: [
      "Make a craft service feel as premium online as it does in person",
      "Show services, packages and prices without overwhelming",
      "Turn interest into a booking request in under a minute",
    ],
    features: [
      { title: "Online booking", text: "Validated request form with service, date and vehicle, checked again on the server." },
      { title: "Packages & pricing", text: "Clear service tiers so visitors can compare at a glance." },
      { title: "Filterable gallery", text: "Finished work by category (exterior, interior, ceramic, correction) with a full-screen lightbox." },
      { title: "Live opening status", text: "Shows whether the studio is open right now." },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    role: ["Art direction", "UI/UX design", "Full-stack development"],
    cover: { src: "/projects/argent-detailing/cover.webp", alt: "ARGENT Detailing homepage: Every surface, obsessively perfected" },
    gallery: [
      { src: "/projects/argent-detailing/gallery.webp", alt: "ARGENT gallery page with category filters" },
      { src: "/projects/argent-detailing/booking.webp", alt: "ARGENT booking page with the reservation form" },
    ],
    links: { live: "https://argent-detailing.vercel.app", github: null },
  },
  {
    slug: "forge-fitness",
    title: "FORGE Fitness",
    category: "Website",
    status: "concept",
    year: "2026",
    summary: "A bold gym website with an online join flow that issues a QR entry pass.",
    overview:
      "A demonstration website for a strength and conditioning club. Eight pages cover the facilities, programs, coaches and memberships, and visitors can join online: pick a plan, enter their details and receive a signed QR entry pass.",
    goals: [
      "Match the energy of the gym floor",
      "Make memberships easy to compare and choose",
      "Let new members sign up without visiting the front desk",
    ],
    features: [
      { title: "Online join flow", text: "Plan, details and payment steps ending in a QR member pass." },
      { title: "Signed QR passes", text: "Entry passes are cryptographically signed, so they can't be forged." },
      { title: "Membership plans", text: "Monthly and annual pricing with a clear comparison and FAQ." },
      { title: "Programs & coaches", text: "Detail dialogs for every program and profiles for the coaching team." },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    role: ["Art direction", "UI/UX design", "Full-stack development"],
    cover: { src: "/projects/forge-fitness/cover.webp", alt: "FORGE Fitness homepage: Built different. Train different." },
    gallery: [
      { src: "/projects/forge-fitness/membership.webp", alt: "FORGE membership plans: Starter, Pro and Elite" },
      { src: "/projects/forge-fitness/join.webp", alt: "FORGE online join flow with plan selection and summary" },
    ],
    links: { live: "https://forge-fitness-sable-theta.vercel.app", github: null },
  },
  {
    slug: "elan-bistro",
    title: "ÉLAN Bistro",
    category: "Website",
    status: "concept",
    year: "2026",
    summary: "An elegant website for a modern European restaurant, with table reservations.",
    overview:
      "A demonstration website for a 42-seat bistro in Le Marais, Paris. Warm photography and classic typography set the mood, while the seasonal menu, gallery and reservation form make it easy to go from browsing to booking a table.",
    goals: [
      "Capture the atmosphere of the dining room",
      "Make a 31-dish menu easy to browse on any device",
      "Turn visitors into reservations",
    ],
    features: [
      { title: "Seasonal menu", text: "Five courses with dietary filters for vegetarian, vegan, gluten- and dairy-free." },
      { title: "Table reservations", text: "Date, time and party size with opening hours built in." },
      { title: "Photo gallery", text: "Filterable gallery of the dishes and the room." },
      { title: "Search & social ready", text: "Structured data and custom share images for every page." },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
    role: ["Art direction", "UI/UX design", "Front-end development"],
    cover: { src: "/projects/elan-bistro/cover.webp", alt: "ÉLAN Bistro homepage: An experience beyond taste" },
    gallery: [
      { src: "/projects/elan-bistro/menu.webp", alt: "ÉLAN seasonal menu with course tabs and dietary filters" },
      { src: "/projects/elan-bistro/reservations.webp", alt: "ÉLAN table reservation form" },
    ],
    links: { live: "https://elan-bistro.vercel.app", github: null },
  },
];

export const featuredProjectSlugs = ["argent-detailing", "forge-fitness", "elan-bistro"];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}

export const statusLabel: Record<Project["status"], string> = {
  concept: "Demo project",
  client: "Client project",
};
