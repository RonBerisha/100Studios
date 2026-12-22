/**
 * Portfolio data.
 *
 * HOW TO ADD A PROJECT
 * 1. Add an object to `projects` below.
 * 2. Set `status` to "client" only for real, delivered client work you have permission to show.
 *    Use "concept" for self-initiated demonstration projects (shown as "Demo project").
 * 3. Media goes in /public/projects/<slug>/:
 *    - `video`: a short muted screen recording of the site (cover.mp4) plus its first frame (poster.webp).
 *      Cards play it as the cover; reduced-motion visitors see the poster only.
 *    - `cover`: a still screenshot, used when there is no video.
 *    - `gallery`: extra screenshots for the case-study page.
 *    When there is neither, the coded preview chosen by `preview` is shown.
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
  /** Coded mock-up shown only when there is no `video` or `cover`. */
  preview?: PreviewVariant;
  /** Muted, looping screen recording used as the card cover. */
  video?: { src: string; poster: string; alt: string };
  cover?: { src: string; alt: string };
  gallery?: { src: string; alt: string }[];
  links: { live: string | null; github: string | null };
};

export const projectCategories: ProjectCategory[] = ["Website", "Web App", "E-commerce", "UI/UX"];

const media = (slug: string, alt: string) => ({
  src: `/projects/${slug}/cover.mp4`,
  poster: `/projects/${slug}/poster.webp`,
  alt,
});

export const projects: Project[] = [
  {
    slug: "noctura",
    title: "NOCTURA",
    category: "Web App",
    status: "concept",
    year: "2026",
    summary: "A nightlife and events platform with ticketing, QR tickets and a door check-in app.",
    overview:
      "A full-stack platform for a fictional Berlin promoter. A cinematic intro and video hero lead into event discovery and ticket checkout. Every ticket gets a QR code, and staff run events, sales and door check-in from their own admin area.",
    goals: [
      "Make a night out feel like an event before the doors open",
      "Sell tickets without overselling, even when a night sells out fast",
      "Give staff one place for events, sales and the door",
    ],
    features: [
      { title: "Event discovery", text: "Search plus date, venue, category and genre filters. Every filter lives in the address bar, so searches can be shared." },
      { title: "Ticketing with QR codes", text: "Orders lock the ticket rows in the database so two buyers can never get the last ticket. Each ticket gets a unique code and QR." },
      { title: "Door check-in", text: "Staff check guests in by typing the code, with a USB scanner, or with the camera where the browser supports it." },
      { title: "Admin area", text: "Sales overview with a 30-day revenue chart, events and ticket tiers, reservations, venues, artists and newsletter export." },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
    role: ["Art direction", "UI/UX design", "Full-stack development", "Database design"],
    video: media("noctura", "NOCTURA homepage: video hero and upcoming nights"),
    gallery: [
      { src: "/projects/noctura/shot-1.webp", alt: "NOCTURA upcoming events" },
      { src: "/projects/noctura/shot-2.webp", alt: "NOCTURA venues and artists" },
    ],
    // Live demo goes online once its Supabase database is connected: then set live to https://noctura-nightlife.vercel.app
    links: { live: null, github: null },
  },
  {
    slug: "orlo-resort",
    title: "ORLO Resort & Spa",
    category: "Web App",
    status: "concept",
    year: "2026",
    summary: "A five-star resort website with a booking engine, guest self-service and hotel admin.",
    overview:
      "A website and booking system for a fictional resort on Greece's Mani coast. An opening film and full-screen video hero set the tone; behind them, live availability, seasonal pricing and a staff dashboard run the hotel.",
    goals: [
      "Sell the feeling of the place before the first room is shown",
      "Take direct bookings with live availability and no double bookings",
      "Let guests change their own stay, and give staff a clear view of the house",
    ],
    features: [
      { title: "Booking engine", text: "Live availability, night-by-night seasonal pricing, extras and taxes. The server always reprices, so browser figures are never trusted." },
      { title: "No double bookings", text: "A database constraint makes overlapping stays in the same room impossible, even with simultaneous requests." },
      { title: "Guest self-service", text: "Guests find their booking with its reference and email, then change dates, add requests or cancel." },
      { title: "Hotel admin", text: "Dashboard, reservations, an availability board, rooms and rates, guests and enquiries, with staff roles and an audit log." },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    role: ["Art direction", "UI/UX design", "Full-stack development", "Booking logic"],
    video: media("orlo-resort", "ORLO homepage: video hero over the coast and the booking bar"),
    gallery: [
      { src: "/projects/orlo-resort/shot-1.webp", alt: "ORLO rooms and suites" },
      { src: "/projects/orlo-resort/shot-2.webp", alt: "ORLO experiences and the beach club" },
    ],
    links: { live: "https://orlo-resort.vercel.app", github: null },
  },
  {
    slug: "halden",
    title: "Halden",
    category: "Website",
    status: "concept",
    year: "2026",
    summary: "A cinematic site for a single-model car dealer, with a live paint and wheel configurator.",
    overview:
      "A portfolio site for a fictional dealership that sells one car: the 911 GT3 RS. A film-led homepage, a configurator for paint and wheels, and a filterable collection of the cars in stock.",
    goals: [
      "Let the car carry the page: big film, few words",
      "Make every car in stock easy to compare",
      "Turn a viewing request into a short, clear form",
    ],
    features: [
      { title: "Intro and hero film", text: "An opening film and logo reveal, served at the right size for each screen. Phones and slow connections get lighter files." },
      { title: "Configurator", text: "Switch paint, wheels and lights on a side-view render of the car." },
      { title: "Filterable collection", text: "Every car in stock, filtered by paint, wheels, year, price and mileage." },
      { title: "Saved cars and requests", text: "Visitors can save cars and send a viewing request." },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Lenis"],
    role: ["Art direction", "UI/UX design", "Front-end development", "Motion"],
    video: media("halden", "Halden homepage: the car in the studio and the configurator"),
    gallery: [
      { src: "/projects/halden/shot-1.webp", alt: "Halden configurator with paint, wheel and light options" },
      { src: "/projects/halden/shot-2.webp", alt: "Halden film section about the engine" },
    ],
    links: { live: "https://halden-gt3rs.vercel.app", github: null },
  },
  {
    slug: "solenne",
    title: "Solenne",
    category: "Website",
    status: "concept",
    year: "2026",
    summary: "A luxury real-estate marketplace with films, map search, floor plans and virtual tours.",
    overview:
      "A cinematic website and property marketplace for a fictional agency selling architect-designed homes. Each residence has its own photographs, floor plan and tour, and the marketplace searches by map.",
    goals: [
      "Present each house the way an architect would",
      "Make sixteen residences easy to search and compare",
      "Turn interest into an enquiry or a booked viewing",
    ],
    features: [
      { title: "Video hero and opening film", text: "Plays once per visit and is skipped for reduced motion and data saver." },
      { title: "Map marketplace", text: "Filters, sorting and a map view. Every search is stored in the address bar." },
      { title: "Floor plans and tours", text: "Plans drawn to each residence's area, plus walkthroughs and 360° rooms." },
      { title: "Enquiries and viewings", text: "Forms validated by the same rules in the browser and on the server." },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "three.js", "MapLibre"],
    role: ["Art direction", "UI/UX design", "Front-end development", "Motion"],
    video: media("solenne", "Solenne homepage: video hero and featured residences"),
    gallery: [
      { src: "/projects/solenne/shot-1.webp", alt: "Solenne featured residences" },
      { src: "/projects/solenne/shot-2.webp", alt: "Solenne residences with prices" },
    ],
    links: { live: "https://solenne-estates-six.vercel.app", github: null },
  },
  {
    slug: "stride",
    title: "STRIDE",
    category: "E-commerce",
    status: "concept",
    year: "2026",
    summary: "A premium running store with film-led product pages, a cart and a demo checkout.",
    overview:
      "An online store for a fictional running shop. Black-and-white film sets the mood, products are shown one at a time, and the cart and checkout run end to end in demo mode.",
    goals: [
      "Make a shoe store feel like a brand, not a catalogue",
      "Keep product choice fast: colourway, size, add to cart",
      "Show a full checkout flow without taking real payments",
    ],
    features: [
      { title: "Film-led design", text: "Intro, hero and brand films served at the right size for each screen. Off-screen films pause." },
      { title: "Product pages", text: "Colourways, sizes and photo galleries, with a 3D viewer ready for models." },
      { title: "Cart and checkout", text: "A full cart and checkout flow in demo mode: no payment provider and no card fields." },
      { title: "Lightweight store state", text: "Cart and orders kept in the browser, so the demo works without an account." },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "React Three Fiber"],
    role: ["Art direction", "UI/UX design", "Front-end development", "E-commerce"],
    video: media("stride", "STRIDE homepage: hero film and the product carousel"),
    gallery: [
      { src: "/projects/stride/shot-1.webp", alt: "STRIDE product carousel" },
      { src: "/projects/stride/shot-2.webp", alt: "STRIDE featured running shoes" },
    ],
    links: { live: "https://stride-running-eight.vercel.app", github: null },
  },
];

export const featuredProjectSlugs = ["noctura", "orlo-resort", "halden"];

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
