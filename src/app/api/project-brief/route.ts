import { briefRows, normalizeBrief, validateBrief, type BriefResponse } from "@/lib/brief";
import { isContactDeliveryConfigured } from "@/lib/contact";

/**
 * POST /api/project-brief
 * The detailed "Start a Project" brief. Validated again on the server, then emailed through
 * Resend (same RESEND_API_KEY / CONTACT_TO_EMAIL as the contact form). Replies go straight
 * to the client's address.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;
const hits = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const json = (body: BriefResponse, status: number) => Response.json(body, { status });

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Header-safe single line (no CR/LF), for the email subject. */
const oneLine = (s: string, max = 80) => s.replace(/[\r\n]+/g, " ").slice(0, max);

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > 32_000) return json({ ok: false, code: "bad_request", message: "The request is too large." }, 413);

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return json({ ok: false, code: "bad_request", message: "The request could not be read." }, 400);
  }

  // Honeypot: real people never fill this hidden field. Pretend success to bots, send nothing.
  const trap = (raw as Record<string, unknown> | null)?.homepage;
  if (typeof trap === "string" && trap.trim() !== "") return json({ ok: true }, 200);

  const brief = normalizeBrief(raw);
  const errors = validateBrief(brief);
  if (Object.keys(errors).length > 0) return json({ ok: false, code: "invalid", errors }, 422);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return json({ ok: false, code: "rate_limited", message: "Too many requests in a short time. Please try again in a few minutes." }, 429);
  }

  if (!isContactDeliveryConfigured()) {
    return json(
      { ok: false, code: "not_configured", message: "The project form is not connected to an email service yet, so your brief was not sent." },
      503,
    );
  }

  const sections = briefRows(brief);
  const text = sections.map((s) => `${s.section.toUpperCase()}\n${s.rows.map(([k, v]) => `${k}: ${v}`).join("\n")}`).join("\n\n");
  const html = `<div style="font-family:system-ui,sans-serif;font-size:14px;color:#111">
<p style="font-size:16px;margin:0 0 16px"><strong>New project brief</strong> from ${escapeHtml(brief.name)} (${escapeHtml(brief.company)})</p>
${sections
  .map(
    (s) => `<h3 style="font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#666;margin:24px 0 8px">${escapeHtml(s.section)}</h3>
<table cellpadding="6" style="border-collapse:collapse">${s.rows
      .map(([k, v]) => `<tr><td style="color:#666;vertical-align:top;white-space:nowrap">${escapeHtml(k)}</td><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`)
      .join("")}</table>`,
  )
  .join("\n")}
</div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "100studios website <onboarding@resend.dev>",
        to: process.env.CONTACT_TO_EMAIL!.split(",").map((s) => s.trim()),
        reply_to: brief.email,
        subject: oneLine(`Project brief — ${brief.company} — ${brief.projectType} — ${brief.budget}`, 140),
        text,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[project-brief] delivery failed", res.status, await res.text().catch(() => ""));
      return json({ ok: false, code: "delivery_failed", message: "We couldn't deliver your brief right now. Please try again shortly." }, 502);
    }
  } catch (err) {
    console.error("[project-brief] delivery error", err);
    return json({ ok: false, code: "delivery_failed", message: "We couldn't deliver your brief right now. Please try again shortly." }, 502);
  }

  return json({ ok: true }, 200);
}
