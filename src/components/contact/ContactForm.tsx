"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, Check, LoaderCircle, Settings2 } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { budgetRanges, projectTypes } from "@/content/services";
import { LIMITS, normalizeContact, validateContact, type ContactErrors, type ContactInput, type ContactResponse } from "@/lib/contact";
import { cn } from "@/lib/cn";

const EASE = [0.16, 1, 0.3, 1] as const;

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "error"; message: string; notConfigured?: boolean };

const empty: ContactInput = { name: "", email: "", company: "", projectType: "", budget: "", message: "" };

export function ContactForm({ configured, fallbackEmail }: { configured: boolean; fallbackEmail: string | null }) {
  const uid = useId();
  const fid = (k: string) => `${uid}-${k}`;
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactInput, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  // Pre-select project type from ?type= (links from the services page).
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("type");
    if (t && (projectTypes as readonly string[]).includes(t)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL on mount
      setValues((v) => ({ ...v, projectType: t }));
    }
  }, []);

  const set = (k: keyof ContactInput, v: string) => {
    const next = { ...values, [k]: v };
    setValues(next);
    if (touched[k]) setErrors((e) => ({ ...e, [k]: validateContact(normalizeContact(next))[k] }));
  };
  const blur = (k: keyof ContactInput) => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors((e) => ({ ...e, [k]: validateContact(normalizeContact(values))[k] }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "submitting") return;
    const input = normalizeContact(values);
    const found = validateContact(input);
    setErrors(found);
    setTouched({ name: true, email: true, company: true, projectType: true, budget: true, message: true });
    if (Object.keys(found).length > 0) {
      const first = (Object.keys(found) as (keyof ContactInput)[])[0];
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(fid(first))}`)?.focus();
      return;
    }

    setStatus({ kind: "submitting" });
    const website = (formRef.current?.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, website }),
      });
      const data = (await res.json().catch(() => null)) as ContactResponse | null;
      if (res.ok && data?.ok) {
        setStatus({ kind: "success" });
        setValues(empty);
        setTouched({});
      } else if (data && !data.ok && data.code === "invalid") {
        setErrors(data.errors);
        setStatus({ kind: "error", message: "Please check the highlighted fields." });
      } else if (data && !data.ok) {
        setStatus({ kind: "error", message: data.message, notConfigured: data.code === "not_configured" });
      } else {
        setStatus({ kind: "error", message: "Something went wrong. Please try again." });
      }
    } catch {
      setStatus({ kind: "error", message: "We couldn't reach the server. Check your connection and try again." });
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const fieldError = (k: keyof ContactInput) =>
    touched[k] && errors[k] ? (
      <motion.p
        id={fid(`${k}-error`)}
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-2 flex items-center gap-2 text-sm text-paper/85"
      >
        <AlertTriangle aria-hidden strokeWidth={1.75} className="size-3.5 shrink-0" />
        {errors[k]}
      </motion.p>
    ) : null;

  const describedBy = (k: keyof ContactInput) => (touched[k] && errors[k] ? fid(`${k}-error`) : undefined);
  const invalid = (k: keyof ContactInput) => (touched[k] && errors[k] ? true : undefined);

  if (status.kind === "success") {
    return (
      <motion.div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE }}
        className="flex min-h-[32rem] flex-col justify-center border border-line p-8 outline-none md:p-14"
      >
        <span className="grid size-16 place-items-center rounded-full bg-paper text-ink">
          <Check aria-hidden strokeWidth={2} className="size-7" />
        </span>
        <h2 className="display-md mt-10">Message sent.</h2>
        <p className="lede mt-5 max-w-md">
          Thank you for reaching out. Your enquiry has been delivered and we&apos;ll get back to you by email.
        </p>
        <div className="mt-10">
          <Button variant="ghost" icon={false} onClick={() => setStatus({ kind: "idle" })}>
            Send another message
          </Button>
        </div>
      </motion.div>
    );
  }

  const submitting = status.kind === "submitting";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-describedby={!configured ? fid("config") : undefined} className="relative">
      {!configured && (
        <div id={fid("config")} className="mb-10 flex gap-4 border border-dashed border-line-strong p-5 text-sm leading-relaxed text-paper/70">
          <Settings2 aria-hidden strokeWidth={1.5} className="mt-0.5 size-5 shrink-0 text-paper/60" />
          <p>
            <span className="font-medium text-paper">Contact form not yet connected.</span> Email delivery hasn&apos;t been
            configured for this site, so submissions can&apos;t be sent right now.
            {fallbackEmail ? (
              <>
                {" "}
                Please email{" "}
                <a className="underline underline-offset-4 hover:text-paper" href={`mailto:${fallbackEmail}`}>
                  {fallbackEmail}
                </a>{" "}
                instead.
              </>
            ) : (
              " Please use one of the channels listed on this page instead."
            )}
          </p>
        </div>
      )}

      <fieldset disabled={submitting} className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
        <legend className="sr-only">Project enquiry</legend>

        <div>
          <label htmlFor={fid("name")} className="eyebrow block">
            Full name <span aria-hidden>*</span>
          </label>
          <input
            id={fid("name")}
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={LIMITS.name}
            className="field"
            placeholder="Your name"
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            onBlur={() => blur("name")}
            aria-invalid={invalid("name")}
            aria-describedby={describedBy("name")}
          />
          {fieldError("name")}
        </div>

        <div>
          <label htmlFor={fid("email")} className="eyebrow block">
            Email address <span aria-hidden>*</span>
          </label>
          <input
            id={fid("email")}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            maxLength={LIMITS.email}
            className="field"
            placeholder="you@company.com"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            onBlur={() => blur("email")}
            aria-invalid={invalid("email")}
            aria-describedby={describedBy("email")}
          />
          {fieldError("email")}
        </div>

        <div>
          <label htmlFor={fid("company")} className="eyebrow block">
            Company <span className="normal-case tracking-normal text-paper/55">(optional)</span>
          </label>
          <input
            id={fid("company")}
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={LIMITS.company}
            className="field"
            placeholder="Company name"
            value={values.company}
            onChange={(e) => set("company", e.target.value)}
            onBlur={() => blur("company")}
            aria-invalid={invalid("company")}
            aria-describedby={describedBy("company")}
          />
          {fieldError("company")}
        </div>

        <div>
          <label htmlFor={fid("projectType")} className="eyebrow block">
            Project type <span aria-hidden>*</span>
          </label>
          <div className="relative">
            <select
              id={fid("projectType")}
              name="projectType"
              required
              className={cn("field pr-8", !values.projectType && "text-paper/55")}
              value={values.projectType}
              onChange={(e) => set("projectType", e.target.value)}
              onBlur={() => blur("projectType")}
              aria-invalid={invalid("projectType")}
              aria-describedby={describedBy("projectType")}
            >
              <option value="" disabled>
                Select a project type
              </option>
              {projectTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <Chevron />
          </div>
          {fieldError("projectType")}
        </div>

        <div className="sm:col-span-2">
          <span id={fid("budget-label")} className="eyebrow block">
            Estimated budget <span className="normal-case tracking-normal text-paper/55">(optional)</span>
          </span>
          <div role="radiogroup" aria-labelledby={fid("budget-label")} className="mt-4 flex flex-wrap gap-2">
            {budgetRanges.map((b) => {
              const on = values.budget === b;
              return (
                <button
                  key={b}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => set("budget", on ? "" : b)}
                  className={cn(
                    "h-10 rounded-full border px-4 text-sm transition-colors duration-300",
                    on ? "border-paper bg-paper text-ink" : "border-line-strong text-paper/65 hover:border-paper/50 hover:text-paper",
                  )}
                >
                  {b}
                </button>
              );
            })}
          </div>
          {fieldError("budget")}
        </div>

        <div className="sm:col-span-2">
          <div className="flex items-baseline justify-between">
            <label htmlFor={fid("message")} className="eyebrow block">
              Project description <span aria-hidden>*</span>
            </label>
            <span className="font-mono text-[0.68rem] text-paper/55" aria-hidden>
              {values.message.length}/{LIMITS.message}
            </span>
          </div>
          <textarea
            id={fid("message")}
            name="message"
            required
            rows={6}
            maxLength={LIMITS.message}
            className="field resize-y"
            placeholder="What are you looking to build? Share goals, timing and anything else that's useful."
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
            onBlur={() => blur("message")}
            aria-invalid={invalid("message")}
            aria-describedby={describedBy("message")}
            data-lenis-prevent
          />
          {fieldError("message")}
        </div>

        {/* Honeypot — hidden from people and assistive tech */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            Website
            <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
          </label>
        </div>
      </fieldset>

      <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs leading-relaxed text-paper/55">
          Fields marked * are required. Your details are only used to reply to your enquiry.
        </p>
        <Button type="submit" size="lg" magnetic disabled={submitting} icon={!submitting} aria-busy={submitting}>
          {submitting ? (
            <span className="flex items-center gap-3">
              <LoaderCircle aria-hidden className="size-4 animate-spin" />
              Sending…
            </span>
          ) : (
            "Send message"
          )}
        </Button>
      </div>

      <AnimatePresence>
        {status.kind === "error" && (
          <motion.div
            ref={statusRef}
            tabIndex={-1}
            role="alert"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="mt-8 flex gap-4 border border-paper/30 bg-white/[0.03] p-5 text-sm leading-relaxed outline-none"
          >
            {status.notConfigured ? (
              <Settings2 aria-hidden strokeWidth={1.5} className="mt-0.5 size-5 shrink-0" />
            ) : (
              <AlertTriangle aria-hidden strokeWidth={1.5} className="mt-0.5 size-5 shrink-0" />
            )}
            <div>
              <p className="font-medium text-paper">{status.notConfigured ? "Message not sent" : "Something went wrong"}</p>
              <p className="mt-1 text-paper/65">
                {status.message}
                {status.notConfigured && fallbackEmail && (
                  <>
                    {" "}
                    You can reach us directly at{" "}
                    <a className="underline underline-offset-4 hover:text-paper" href={`mailto:${fallbackEmail}`}>
                      {fallbackEmail}
                    </a>
                    .
                  </>
                )}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}

function Chevron() {
  return (
    <svg aria-hidden viewBox="0 0 12 12" className="pointer-events-none absolute right-1 top-1/2 size-3 -translate-y-1/2 text-paper/50">
      <path d="M2 4.5 6 8l4-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
