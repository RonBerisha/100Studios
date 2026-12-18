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
  {
    slug: "brume-bakery",
    title: "Brumë Bakery",
    category: "Website",
    status: "concept",
    year: "2026",
    summary: "A warm, appetite-first website for an artisan bakery in Prishtina, in Albanian.",
    overview:
      "A demonstration website for an artisan bakery and café. Fresh bread and pastries lead every section, the full menu is one tap away, and the page always shows whether the bakery is open right now.",
    goals: [
      "Make visitors hungry within the first scroll",
      "Keep the menu and prices easy to read on a phone",
      "Turn visits into calls, orders and walk-ins",
    ],
    features: [
      { title: "Live open status", text: "Shows open or closed in real time, using Prishtina's time zone." },
      { title: "Tabbed menu", text: "Burgers, sandwiches, bakery and drinks, with prices and offers." },
      { title: "Photo gallery", text: "A full-screen lightbox with arrow and keyboard controls." },
      { title: "Reviews & location", text: "A review carousel, opening hours for every day and a map." },
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    role: ["Art direction", "UI/UX design", "Front-end development"],
    cover: { src: "/projects/brume-bakery/cover.webp", alt: "Brumë Bakery homepage: Bukë me shpirt, e pjekun n'Prishtinë" },
    gallery: [
      { src: "/projects/brume-bakery/oven.webp", alt: "Brumë 'from the oven' section with pastries, pretzels and sandwiches" },
      { src: "/projects/brume-bakery/menu.webp", alt: "Brumë tabbed menu card" },
    ],
    links: { live: "https://brume-bakery.vercel.app", github: null },
  },
  {
    slug: "vanta-cutz",
    title: "Vanta Cutz",
    category: "Website",
    status: "concept",
    year: "2026",
    summary: "A bold, dark one-page site for a modern barber, built to turn visits into calls.",
    overview:
      "A demonstration website for a modern barbershop in Prishtina, in Albanian. Big type and moody photography set the tone, and every section points to one action: call and grab a chair.",
    goals: [
      "Feel as sharp as a fresh fade",
      "Make calling the shop a single tap",
      "Show the work, not just tell about it",
    ],
    features: [
      { title: "Tap to call", text: "Opens the dialer on phones and copies the number on desktop." },
      { title: "Endless reviews", text: "A smooth, auto-scrolling review strip at a constant speed on any screen." },
      { title: "Gallery grid", text: "A mixed tall-and-wide photo grid of recent cuts." },
      { title: "Find us", text: "Opening hours, contact details and an embedded map." },
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    role: ["Art direction", "UI/UX design", "Front-end development"],
    cover: { src: "/projects/vanta-cutz/cover.webp", alt: "Vanta Cutz homepage: Fade-a fresk. Vija taman. Qdo herë." },
    gallery: [
      { src: "/projects/vanta-cutz/about.webp", alt: "Vanta Cutz about section with ratings" },
      { src: "/projects/vanta-cutz/gallery.webp", alt: "Vanta Cutz gallery of recent cuts" },
    ],
    links: { live: "https://vanta-cutz.vercel.app", github: null },
  },
  {
    slug: "brio-barbershop",
    title: "Brio Barbershop",
    category: "Website",
    status: "concept",
    year: "2026",
    summary: "An editorial barbershop site with a spinning 3D chrome logo.",
    overview:
      "A demonstration website for a walk-in barbershop in Prishtina, in Albanian. Oversized type, a rotating 3D coin logo and a clean, light layout give a classic trade a modern, confident look.",
    goals: [
      "Give a classic barbershop a memorable, modern identity",
      "Make walk-in hours and directions obvious",
      "Keep it fast and simple on a phone",
    ],
    features: [
      { title: "3D chrome logo", text: "A spinning coin emblem rendered live with three.js, with a fallback image." },
      { title: "Live opening hours", text: "Today's hours highlighted automatically." },
      { title: "Looks & lightbox", text: "Recent cuts with a full-screen photo viewer." },
      { title: "Review carousel", text: "A continuous carousel of customer reviews." },
    ],
    stack: ["HTML", "CSS", "JavaScript", "three.js"],
    role: ["Art direction", "UI/UX design", "Front-end development"],
    cover: { src: "/projects/brio-barbershop/cover.webp", alt: "Brio Barbershop homepage with oversized title over a barber at work" },
    gallery: [
      { src: "/projects/brio-barbershop/lokali.webp", alt: "Brio Barbershop 'the shop' section" },
      { src: "/projects/brio-barbershop/reviews.webp", alt: "Brio Barbershop reviews, hours and location" },
    ],
    links: { live: "https://brio-barbershop.vercel.app", github: null },
  },
  {
    slug: "aurelle-esthetic",
    title: "Aurelle Esthetic",
    category: "Website",
    status: "concept",
    year: "2026",
    summary: "A calm, elegant website for a beauty studio, with smooth scroll animation.",
    overview:
      "A demonstration website for a nails, brows, lashes and waxing studio in Prishtina, in Albanian. Soft colours, refined typography and gentle motion reflect the calm of the studio itself.",
    goals: [
      "Feel calm, clean and trustworthy",
      "Present five services clearly in one place",
      "Make booking an appointment effortless",
    ],
    features: [
      { title: "Scroll animation", text: "Text and images reveal smoothly as you scroll (GSAP, Lenis)." },
      { title: "Live open badge", text: "Shows whether the studio is open now and when it closes." },
      { title: "Service cards", text: "Nails, waxing, brows, lash lift and tanning at a glance." },
      { title: "Gallery & booking", text: "A photo gallery with lightbox, hours table, map and call-to-book." },
    ],
    stack: ["HTML", "CSS", "JavaScript", "GSAP"],
    role: ["Art direction", "UI/UX design", "Front-end development"],
    cover: { src: "/projects/aurelle-esthetic/cover.webp", alt: "Aurelle Esthetic homepage: Bukuri e kujdesur deri në detajin e fundit" },
    gallery: [
      { src: "/projects/aurelle-esthetic/services.webp", alt: "Aurelle Esthetic services section" },
      { src: "/projects/aurelle-esthetic/gallery.webp", alt: "Aurelle Esthetic studio gallery" },
    ],
    links: { live: "https://aurelle-esthetic.vercel.app", github: null },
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
