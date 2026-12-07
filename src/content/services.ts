export type ServiceGlyphName = "website" | "commerce" | "application" | "interface" | "solutions";

export type Service = {
  slug: string;
  index: string;
  title: string;
  short: string;
  summary: string;
  description: string;
  glyph: ServiceGlyphName;
  included: string[];
  benefits: { title: string; text: string }[];
  idealFor: string;
  cta: string;
  /** Value pre-selected in the contact form's "Project type" field. */
  projectType: string;
  /** Shown in the four-up overview on the homepage. */
  featured: boolean;
};

export const services: Service[] = [
  {
    slug: "website-development",
    index: "01",
    title: "Website Development",
    short: "Websites",
    summary:
      "Modern, responsive websites designed to establish your online presence and convert visitors.",
    description:
      "Your website is often the first conversation a client has with your business. We design and build fast, responsive websites with a clear structure, strong visual identity and content that leads people toward contacting you — from a focused landing page to a complete multi-page company site.",
    glyph: "website",
    included: [
      "Art-directed visual design",
      "Responsive, mobile-first build",
      "Content structure and copy guidance",
      "Technical SEO and metadata",
      "Analytics and contact form setup",
      "Content management where needed",
    ],
    benefits: [
      { title: "Credibility", text: "A considered, premium presence that reflects the quality of your work." },
      { title: "Performance", text: "Lean, modern code that loads quickly on every device." },
      { title: "Conversion", text: "Layouts planned around the actions you want visitors to take." },
    ],
    idealFor: "Companies, studios and professionals who need a credible presence that brings in enquiries.",
    cta: "Start a website project",
    projectType: "Website",
    featured: true,
  },
  {
    slug: "e-commerce",
    index: "02",
    title: "E-commerce Websites",
    short: "E-commerce",
    summary: "Online stores designed to make browsing simple and purchasing effortless.",
    description:
      "We build online stores that present products with care and remove friction from checkout. Product discovery, filtering, detailed product pages, cart and payments are designed as one continuous experience, built on a platform that fits the size of your catalogue and the way you operate.",
    glyph: "commerce",
    included: [
      "Storefront and product page design",
      "Catalogue structure, search and filters",
      "Cart and checkout flow",
      "Payment provider integration",
      "Inventory and order management setup",
      "Product SEO and structured data",
    ],
    benefits: [
      { title: "Clarity", text: "Products presented so customers understand them quickly." },
      { title: "Less friction", text: "Fewer steps between interest and a completed order." },
      { title: "Room to grow", text: "A structure that scales as your catalogue expands." },
    ],
    idealFor: "Brands and retailers selling physical or digital products online.",
    cta: "Start an e-commerce project",
    projectType: "E-commerce",
    featured: false,
  },
  {
    slug: "web-applications",
    index: "03",
    title: "Web Applications",
    short: "Web Apps",
    summary: "Custom digital platforms and applications built around your business needs.",
    description:
      "When off-the-shelf software no longer fits, we design and develop custom web applications: dashboards, booking systems, client portals, internal tools and SaaS products. Each one is built around your real workflows, with secure authentication, reliable data handling and an interface your team actually enjoys using.",
    glyph: "application",
    included: [
      "Product discovery and scoping",
      "Application architecture",
      "Interface and interaction design",
      "Front-end and back-end development",
      "Authentication, roles and permissions",
      "Deployment, monitoring and handover",
    ],
    benefits: [
      { title: "Fit", text: "Software shaped around how your business already works." },
      { title: "Efficiency", text: "Manual, repetitive tasks replaced with clear digital flows." },
      { title: "Ownership", text: "A platform you control, built to be extended over time." },
    ],
    idealFor: "Businesses with processes that outgrew spreadsheets and generic tools.",
    cta: "Start an application project",
    projectType: "Web application",
    featured: true,
  },
  {
    slug: "ui-ux-design",
    index: "04",
    title: "UI/UX Design",
    short: "UI/UX",
    summary: "Thoughtful interfaces and user experiences that combine aesthetics with functionality.",
    description:
      "Good design is how something works, not only how it looks. We map user journeys, structure information and design interfaces that are clear, consistent and distinctive — delivered as interactive prototypes and a reusable design system your developers can build from.",
    glyph: "interface",
    included: [
      "User journeys and information architecture",
      "Wireframes and interactive prototypes",
      "High-fidelity interface design",
      "Design systems and component libraries",
      "Usability review of existing products",
      "Developer-ready handoff",
    ],
    benefits: [
      { title: "Usability", text: "Interfaces people understand without explanation." },
      { title: "Consistency", text: "One visual language across every screen and state." },
      { title: "Speed", text: "Decisions validated in prototypes before code is written." },
    ],
    idealFor: "Teams launching a new product or refining an existing one.",
    cta: "Start a design project",
    projectType: "UI/UX design",
    featured: true,
  },
  {
    slug: "digital-solutions",
    index: "05",
    title: "Digital Solutions",
    short: "Solutions",
    summary: "Tailored technology solutions that help businesses improve their digital operations.",
    description:
      "Some problems don't fit neatly into a website or an app. We help businesses connect their tools, automate routine work and modernise the systems behind their operations — from integrations and automations to booking, reservation and internal management solutions.",
    glyph: "solutions",
    included: [
      "Technical consultation and planning",
      "Third-party integrations and APIs",
      "Workflow and process automation",
      "Booking and reservation systems",
      "Migration of legacy websites and tools",
      "Ongoing maintenance and support",
    ],
    benefits: [
      { title: "Connected", text: "Your tools sharing data instead of working in isolation." },
      { title: "Time back", text: "Routine work automated so your team can focus on clients." },
      { title: "Future-ready", text: "Systems modernised to support the next stage of growth." },
    ],
    idealFor: "Businesses looking to modernise operations or connect existing systems.",
    cta: "Discuss a custom solution",
    projectType: "Digital solution",
    featured: true,
  },
];

export const featuredServices = services.filter((s) => s.featured);

export const projectTypes = [
  "Website",
  "E-commerce",
  "Web application",
  "UI/UX design",
  "Digital solution",
  "Not sure yet",
] as const;

export const budgetRanges = [
  "Under €2,000",
  "€2,000 – €5,000",
  "€5,000 – €10,000",
  "€10,000 – €25,000",
  "€25,000+",
  "Not sure yet",
] as const;
