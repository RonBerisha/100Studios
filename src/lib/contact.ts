import { budgetRanges, projectTypes } from "@/content/services";

/** Shared between the contact form (client) and the API route (server). */

export type ContactInput = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export const LIMITS = { name: 120, email: 200, company: 160, message: 5000, messageMin: 20 } as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeContact(raw: unknown): ContactInput {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  return {
    name: str(r.name),
    email: str(r.email).toLowerCase(),
    company: str(r.company),
    projectType: str(r.projectType),
    budget: str(r.budget),
    message: str(r.message),
  };
}

export function validateContact(input: ContactInput): ContactErrors {
  const e: ContactErrors = {};
  if (!input.name) e.name = "Please enter your full name.";
  else if (input.name.length < 2) e.name = "Your name looks too short.";
  else if (input.name.length > LIMITS.name) e.name = `Please keep your name under ${LIMITS.name} characters.`;

  if (!input.email) e.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(input.email) || input.email.length > LIMITS.email) e.email = "Please enter a valid email address.";

  if (input.company.length > LIMITS.company) e.company = `Please keep this under ${LIMITS.company} characters.`;

  if (!input.projectType) e.projectType = "Please choose a project type.";
  else if (!(projectTypes as readonly string[]).includes(input.projectType)) e.projectType = "Please choose a project type from the list.";

  if (input.budget && !(budgetRanges as readonly string[]).includes(input.budget)) e.budget = "Please choose a budget from the list.";

  if (!input.message) e.message = "Please tell us a little about your project.";
  else if (input.message.length < LIMITS.messageMin) e.message = `Please add a bit more detail (at least ${LIMITS.messageMin} characters).`;
  else if (input.message.length > LIMITS.message) e.message = `Please keep your message under ${LIMITS.message} characters.`;

  return e;
}

/** Server-only check: is an email delivery service configured? */
export function isContactDeliveryConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL);
}

export type ContactResponse =
  | { ok: true }
  | { ok: false; code: "invalid"; errors: ContactErrors }
  | { ok: false; code: "not_configured" | "rate_limited" | "delivery_failed" | "bad_request"; message: string };
