import { budgetRanges, projectTypes } from "@/content/services";

/**
 * Project brief: the detailed form for clients who are ready to build.
 * Shared between the form (client) and /api/project-brief (server).
 */

export const decisionOptions = ["Yes, I make the decision", "I decide together with others", "I'm collecting info for someone else"] as const;
export const scopeOptions = ["A brand-new website or app", "A redesign of an existing one", "Improvements to an existing one"] as const;
export const featureOptions = [
  "Online booking",
  "Online payments / shop",
  "Contact & lead forms",
  "Blog / news",
  "Content I can edit myself",
  "Multiple languages",
  "User accounts / login",
  "Integrations (CRM, email, etc.)",
  "SEO & analytics",
  "Automation / AI",
] as const;
export const timelineOptions = ["As soon as possible", "Within 1 month", "1–3 months", "3–6 months", "Flexible"] as const;
export const readinessOptions = ["Ready to start now", "Within the next month", "Still comparing options"] as const;
export const materialOptions = ["Logo & branding", "Text / copy", "Photos / video", "Nothing yet"] as const;
export const contactOptions = ["Email", "Phone call", "WhatsApp"] as const;
export const sourceOptions = ["Google", "Instagram", "LinkedIn", "Referral", "Other"] as const;

export type BriefInput = {
  // 1. You
  name: string;
  email: string;
  phone: string;
  company: string;
  website: string;
  decision: string;
  // 2. Project
  projectType: string;
  scope: string;
  goals: string;
  features: string[];
  references: string;
  // 3. Budget & timing
  budget: string;
  timeline: string;
  readiness: string;
  materials: string[];
  contactPref: string;
  source: string;
};

export type BriefErrors = Partial<Record<keyof BriefInput, string>>;

export const BRIEF_LIMITS = { name: 120, email: 200, phone: 30, company: 160, website: 200, goals: 4000, goalsMin: 30, references: 2000 } as const;

export const BRIEF_STEPS = [
  { id: "you", title: "About you", fields: ["name", "email", "phone", "company", "website", "decision"] },
  { id: "project", title: "Your project", fields: ["projectType", "scope", "goals", "features", "references"] },
  { id: "budget", title: "Budget & timing", fields: ["budget", "timeline", "readiness", "materials", "contactPref", "source"] },
  { id: "review", title: "Review & send", fields: [] },
] as const satisfies readonly { id: string; title: string; fields: readonly (keyof BriefInput)[] }[];

export const emptyBrief: BriefInput = {
  name: "",
  email: "",
  phone: "",
  company: "",
  website: "",
  decision: "",
  projectType: "",
  scope: "",
  goals: "",
  features: [],
  references: "",
  budget: "",
  timeline: "",
  readiness: "",
  materials: [],
  contactPref: "",
  source: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9 ()\-./]{6,30}$/;
const SITE_RE = /^(https?:\/\/)?[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i;

const oneOf = (list: readonly string[], v: string) => list.includes(v);

export function normalizeBrief(raw: unknown): BriefInput {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const list = (v: unknown, allowed: readonly string[]) =>
    Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === "string" && allowed.includes(x)))] : [];
  return {
    name: str(r.name),
    email: str(r.email).toLowerCase(),
    phone: str(r.phone),
    company: str(r.company),
    website: str(r.website),
    decision: str(r.decision),
    projectType: str(r.projectType),
    scope: str(r.scope),
    goals: str(r.goals),
    features: list(r.features, featureOptions),
    references: str(r.references),
    budget: str(r.budget),
    timeline: str(r.timeline),
    readiness: str(r.readiness),
    materials: list(r.materials, materialOptions),
    contactPref: str(r.contactPref),
    source: str(r.source),
  };
}

export function validateBrief(b: BriefInput): BriefErrors {
  const e: BriefErrors = {};
  const choose = (k: keyof BriefInput, list: readonly string[], msg: string) => {
    const v = b[k] as string;
    if (!v) e[k] = msg;
    else if (!oneOf(list, v)) e[k] = "Please choose an option from the list.";
  };

  if (!b.name) e.name = "Please enter your full name.";
  else if (b.name.length < 2) e.name = "Your name looks too short.";
  else if (b.name.length > BRIEF_LIMITS.name) e.name = `Please keep your name under ${BRIEF_LIMITS.name} characters.`;

  if (!b.email) e.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(b.email) || b.email.length > BRIEF_LIMITS.email) e.email = "Please enter a valid email address.";

  if (b.phone && !PHONE_RE.test(b.phone)) e.phone = "Please enter a valid phone number.";
  if (!b.company) e.company = "Please enter your business or project name.";
  else if (b.company.length > BRIEF_LIMITS.company) e.company = `Please keep this under ${BRIEF_LIMITS.company} characters.`;
  if (b.website && (!SITE_RE.test(b.website) || b.website.length > BRIEF_LIMITS.website)) e.website = "Please enter a valid web address, e.g. example.com.";
  choose("decision", decisionOptions, "Please tell us who makes the decision.");

  choose("projectType", projectTypes, "Please choose a project type.");
  choose("scope", scopeOptions, "Please choose what you need.");
  if (!b.goals) e.goals = "Please describe what you want to achieve.";
  else if (b.goals.length < BRIEF_LIMITS.goalsMin) e.goals = `Please add a bit more detail (at least ${BRIEF_LIMITS.goalsMin} characters).`;
  else if (b.goals.length > BRIEF_LIMITS.goals) e.goals = `Please keep this under ${BRIEF_LIMITS.goals} characters.`;
  if (b.references.length > BRIEF_LIMITS.references) e.references = `Please keep this under ${BRIEF_LIMITS.references} characters.`;

  choose("budget", budgetRanges, "Please choose a budget range.");
  choose("timeline", timelineOptions, "Please choose a timeline.");
  choose("readiness", readinessOptions, "Please tell us when you'd like to start.");
  choose("contactPref", contactOptions, "Please choose how we should contact you.");
  if (b.contactPref && b.contactPref !== "Email" && !b.phone) e.phone = "Please add a phone number so we can call or message you.";
  if (b.source && !oneOf(sourceOptions, b.source)) e.source = "Please choose an option from the list.";

  return e;
}

/** Errors that belong to one step (used to block "Next" until the step is complete). */
export function stepErrors(errors: BriefErrors, step: number): BriefErrors {
  const fields = BRIEF_STEPS[step]?.fields ?? [];
  return Object.fromEntries(Object.entries(errors).filter(([k]) => (fields as readonly string[]).includes(k))) as BriefErrors;
}

/** The brief as label/value rows, for the review step and the email. */
export function briefRows(b: BriefInput): { section: string; rows: [string, string][] }[] {
  const dash = (v: string) => v || "—";
  return [
    {
      section: "About you",
      rows: [
        ["Name", b.name],
        ["Email", b.email],
        ["Phone", dash(b.phone)],
        ["Business", b.company],
        ["Current website", dash(b.website)],
        ["Decision", b.decision],
      ],
    },
    {
      section: "Project",
      rows: [
        ["Project type", b.projectType],
        ["What's needed", b.scope],
        ["Goals", b.goals],
        ["Features", b.features.length ? b.features.join(", ") : "—"],
        ["References", dash(b.references)],
      ],
    },
    {
      section: "Budget & timing",
      rows: [
        ["Budget", b.budget],
        ["Timeline", b.timeline],
        ["Ready to start", b.readiness],
        ["Materials ready", b.materials.length ? b.materials.join(", ") : "—"],
        ["Preferred contact", b.contactPref],
        ["Heard about us", dash(b.source)],
      ],
    },
  ];
}

export type BriefResponse =
  | { ok: true }
  | { ok: false; code: "invalid"; errors: BriefErrors }
  | { ok: false; code: "not_configured" | "rate_limited" | "delivery_failed" | "bad_request"; message: string };
