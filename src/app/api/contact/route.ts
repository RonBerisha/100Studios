import { isContactDeliveryConfigured, normalizeContact, validateContact, type ContactResponse } from "@/lib/contact";

/**
 * POST /api/contact
 * Validates the enquiry and delivers it by email through Resend (https://resend.com) using
 * plain fetch — no SDK dependency. Required env vars: RESEND_API_KEY, CONTACT_TO_EMAIL.
 * Optional: CONTACT_FROM_EMAIL (must be a sender on a domain verified in Resend).
 *
 * If delivery is not configured the endpoint answers 503 `not_configured` and the UI says so
 * explicitly — it never pretends a message was sent.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const json = (body: ContactResponse, status: number) => Response.json(body, { status });

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return json({ ok: false, code: "bad_request", message: "The request could not be read." }, 400);
  }

  // Honeypot: real users never fill this hidden field. Pretend success to bots, but send nothing.
  const trap = (raw as Record<string, unknown> | null)?.website;
  if (typeof trap === "string" && trap.trim() !== "") return json({ ok: true }, 200);

  const input = normalizeContact(raw);
  const errors = validateContact(input);
  if (Object.keys(errors).length > 0) return json({ ok: false, code: "invalid", errors }, 422);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return json({ ok: false, code: "rate_limited", message: "Too many messages in a short time. Please try again in a few minutes." }, 429);
  }

  if (!isContactDeliveryConfigured()) {
    return json(
      {
        ok: false,
        code: "not_configured",
        message: "The contact form is not connected to an email service yet, so your message was not sent.",
      },
      503,
    );
  }

  const rows: [string, string][] = [
    ["Name", input.name],
    ["Email", input.email],
    ["Company", input.company || "—"],
    ["Project type", input.projectType],
    ["Budget", input.budget || "—"],
  ];
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${input.message}`;
  const html = `<table cellpadding="6" style="font-family:system-ui,sans-serif;font-size:14px">${rows
    .map(([k, v]) => `<tr><td style="color:#666">${k}</td><td>${escapeHtml(v)}</td></tr>`)
    .join("")}</table><p style="font-family:system-ui,sans-serif;font-size:14px;white-space:pre-wrap">${escapeHtml(input.message)}</p>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "100studios website <onboarding@resend.dev>",
        to: process.env.CONTACT_TO_EMAIL!.split(",").map((s) => s.trim()),
        reply_to: input.email,
        subject: `New enquiry — ${input.projectType} — ${input.name}`,
        text,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[contact] delivery failed", res.status, await res.text().catch(() => ""));
      return json({ ok: false, code: "delivery_failed", message: "We couldn't deliver your message right now. Please try again shortly." }, 502);
    }
  } catch (err) {
    console.error("[contact] delivery error", err);
    return json({ ok: false, code: "delivery_failed", message: "We couldn't deliver your message right now. Please try again shortly." }, 502);
  }

  return json({ ok: true }, 200);
}
