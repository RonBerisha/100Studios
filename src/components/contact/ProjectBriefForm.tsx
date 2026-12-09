"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, ArrowLeft, Check, LoaderCircle, Settings2 } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { budgetRanges, projectTypes } from "@/content/services";
import {
  BRIEF_LIMITS,
  BRIEF_STEPS,
  briefRows,
  contactOptions,
  decisionOptions,
  emptyBrief,
  featureOptions,
  materialOptions,
  normalizeBrief,
  readinessOptions,
  scopeOptions,
  sourceOptions,
  stepErrors,
  timelineOptions,
  validateBrief,
  type BriefErrors,
  type BriefInput,
  type BriefResponse,
} from "@/lib/brief";
import { cn } from "@/lib/cn";

const EASE = [0.16, 1, 0.3, 1] as const;
type Key = keyof BriefInput;
type Status = { kind: "idle" } | { kind: "submitting" } | { kind: "success" } | { kind: "error"; message: string; notConfigured?: boolean };

export function ProjectBriefForm({ configured, fallbackEmail }: { configured: boolean; fallbackEmail: string | null }) {
  const uid = useId();
  const fid = (k: string) => `${uid}-${k}`;
  const [values, setValues] = useState<BriefInput>(emptyBrief);
  const [errors, setErrors] = useState<BriefErrors>({});
  const [touched, setTouched] = useState<Partial<Record<Key, boolean>>>({});
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const topRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const moved = useRef(false);

  // Pre-select the project type from ?type= (links from the services page).
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("type");
    if (t && (projectTypes as readonly string[]).includes(t)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL on mount
      setValues((v) => ({ ...v, projectType: t }));
    }
  }, []);

  // After moving between steps: bring the form into view and focus the step heading.
  useEffect(() => {
    if (!moved.current) return;
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  const revalidate = (next: BriefInput, keys: Key[]) => {
    const all = validateBrief(normalizeBrief(next));
    setErrors((e) => {
      const copy = { ...e };
      for (const k of keys) copy[k] = all[k];
      return copy;
    });
  };
  const set = <K extends Key>(k: K, v: BriefInput[K]) => {
    const next = { ...values, [k]: v };
    setValues(next);
    const keys: Key[] = touched[k] ? [k] : [];
    if (k === "contactPref" && touched.phone) keys.push("phone");
    if (keys.length) revalidate(next, keys);
  };
  const blur = (k: Key) => {
    setTouched((t) => ({ ...t, [k]: true }));
    revalidate(values, [k]);
  };
  const toggle = (k: "features" | "materials", v: string) => {
    const cur = values[k];
    let next = cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v];
    if (k === "materials") next = v === "Nothing yet" ? (cur.includes(v) ? [] : [v]) : next.filter((x) => x !== "Nothing yet");
    set(k, next);
  };

  const showErr = (k: Key) => (touched[k] && errors[k] ? errors[k] : undefined);

  function goTo(target: number) {
    moved.current = true;
    setStep(target);
  }

  function next() {
    const found = stepErrors(validateBrief(normalizeBrief(values)), step);
    const fields = BRIEF_STEPS[step].fields as readonly Key[];
    setTouched((t) => ({ ...t, ...Object.fromEntries(fields.map((f) => [f, true])) }));
    setErrors((e) => {
      const copy = { ...e };
      for (const f of fields) copy[f] = found[f];
      return copy;
    });
    const first = fields.find((f) => found[f]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(fid(first))}`)?.focus();
      return;
    }
    goTo(step + 1);
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step < BRIEF_STEPS.length - 1) return next();
    if (status.kind === "submitting") return;

    const input = normalizeBrief(values);
    const found = validateBrief(input);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      setTouched(Object.fromEntries(Object.keys(found).map((k) => [k, true])));
      goTo(BRIEF_STEPS.findIndex((s) => (s.fields as readonly string[]).some((f) => found[f as Key])));
      return;
    }

    setStatus({ kind: "submitting" });
    const trap = (formRef.current?.elements.namedItem("homepage") as HTMLInputElement | null)?.value ?? "";
    try {
      const res = await fetch("/api/project-brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, homepage: trap }),
      });
      const data = (await res.json().catch(() => null)) as BriefResponse | null;
      if (res.ok && data?.ok) {
        setStatus({ kind: "success" });
      } else if (data && !data.ok && data.code === "invalid") {
        setErrors(data.errors);
        setTouched(Object.fromEntries(Object.keys(data.errors).map((k) => [k, true])));
        setStatus({ kind: "error", message: "Please check the highlighted fields." });
        goTo(Math.max(0, BRIEF_STEPS.findIndex((s) => (s.fields as readonly string[]).some((f) => data.errors[f as Key]))));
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

  if (status.kind === "success") {
    return (
      <motion.div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE }}
        className="flex min-h-[30rem] flex-col justify-center border border-line p-8 outline-none md:p-14"
      >
        <span className="grid size-16 place-items-center rounded-full bg-paper text-ink">
          <Check aria-hidden strokeWidth={2} className="size-7" />
        </span>
        <h2 className="display-md mt-10">Brief received.</h2>
        <p className="lede mt-5 max-w-md">
          Thank you, {values.name.split(" ")[0]}. We&apos;ll review your project and get back to you
          {values.contactPref === "Email" ? " by email" : values.contactPref === "Phone call" ? " with a call" : " on WhatsApp"} to set up a first
          conversation.
        </p>
      </motion.div>
    );
  }

  const submitting = status.kind === "submitting";
  const last = step === BRIEF_STEPS.length - 1;

  return (
    <div ref={topRef} className="scroll-mt-[calc(var(--header-h)+1.5rem)]">
      {/* Progress */}
      <ol className="grid grid-cols-4 gap-2" aria-label="Brief progress">
        {BRIEF_STEPS.map((s, i) => (
          <li key={s.id} aria-current={i === step ? "step" : undefined}>
            <span className={cn("block h-0.5 transition-colors duration-500", i <= step ? "bg-paper" : "bg-paper/15")} />
            <span className={cn("mt-3 block font-mono text-[0.68rem] uppercase tracking-[0.16em]", i === step ? "text-paper" : "text-paper/45")}>
              <span className="sm:hidden">0{i + 1}</span>
              <span className="hidden sm:inline">
                0{i + 1} {s.title}
              </span>
            </span>
          </li>
        ))}
      </ol>

      <form ref={formRef} onSubmit={onSubmit} noValidate className="relative mt-12">
        {!configured && (
          <div className="mb-10 flex gap-4 border border-dashed border-line-strong p-5 text-sm leading-relaxed text-paper/70">
            <Settings2 aria-hidden strokeWidth={1.5} className="mt-0.5 size-5 shrink-0 text-paper/60" />
            <p>
              <span className="font-medium text-paper">Project form not yet connected.</span> Submissions can&apos;t be sent right now.
              {fallbackEmail && (
                <>
                  {" "}
                  Please email{" "}
                  <a className="underline underline-offset-4 hover:text-paper" href={`mailto:${fallbackEmail}`}>
                    {fallbackEmail}
                  </a>{" "}
                  instead.
                </>
              )}
            </p>
          </div>
        )}

        <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold tracking-[-0.03em] outline-none md:text-3xl">
          <span className="sr-only">
            Step {step + 1} of {BRIEF_STEPS.length}:{" "}
          </span>
          {BRIEF_STEPS[step].title}
        </h2>

        <AnimatePresence mode="wait" initial={false}>
          <motion.fieldset
            key={step}
            disabled={submitting}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2"
          >
            <legend className="sr-only">{BRIEF_STEPS[step].title}</legend>

            {step === 0 && (
              <>
                <TextField id={fid("name")} label="Full name" required autoComplete="name" placeholder="Your name" maxLength={BRIEF_LIMITS.name}
                  value={values.name} onChange={(v) => set("name", v)} onBlur={() => blur("name")} error={showErr("name")} />
                <TextField id={fid("email")} label="Email address" required type="email" inputMode="email" autoComplete="email" placeholder="you@company.com"
                  maxLength={BRIEF_LIMITS.email} value={values.email} onChange={(v) => set("email", v)} onBlur={() => blur("email")} error={showErr("email")} />
                <TextField id={fid("company")} label="Business or project name" required autoComplete="organization" placeholder="Company name"
                  maxLength={BRIEF_LIMITS.company} value={values.company} onChange={(v) => set("company", v)} onBlur={() => blur("company")} error={showErr("company")} />
                <TextField id={fid("phone")} label="Phone" optional={values.contactPref === "" || values.contactPref === "Email"} type="tel" inputMode="tel"
                  autoComplete="tel" placeholder="+383 44 000 000" maxLength={BRIEF_LIMITS.phone} value={values.phone} onChange={(v) => set("phone", v)}
                  onBlur={() => blur("phone")} error={showErr("phone")} />
                <TextField id={fid("website")} label="Current website" optional type="url" inputMode="url" autoComplete="url" placeholder="example.com"
                  maxLength={BRIEF_LIMITS.website} value={values.website} onChange={(v) => set("website", v)} onBlur={() => blur("website")}
                  error={showErr("website")} className="sm:col-span-2" />
                <Choice id={fid("decision")} label="Are you the decision-maker?" required options={decisionOptions} value={values.decision}
                  onChange={(v) => { set("decision", v); setTouched((t) => ({ ...t, decision: true })); }} error={showErr("decision")} />
              </>
            )}

            {step === 1 && (
              <>
                <Choice id={fid("projectType")} label="What are we building?" required options={projectTypes} value={values.projectType}
                  onChange={(v) => { set("projectType", v); setTouched((t) => ({ ...t, projectType: true })); }} error={showErr("projectType")} />
                <Choice id={fid("scope")} label="What do you need?" required options={scopeOptions} value={values.scope}
                  onChange={(v) => { set("scope", v); setTouched((t) => ({ ...t, scope: true })); }} error={showErr("scope")} />
                <TextArea id={fid("goals")} label="Goals" required rows={5} maxLength={BRIEF_LIMITS.goals}
                  placeholder="What should the project achieve? Who is it for, and what does success look like?"
                  value={values.goals} onChange={(v) => set("goals", v)} onBlur={() => blur("goals")} error={showErr("goals")} />
                <Multi id={fid("features")} label="Features you'll need" options={featureOptions} value={values.features} onToggle={(v) => toggle("features", v)} />
                <TextArea id={fid("references")} label="Websites you like" optional rows={3} maxLength={BRIEF_LIMITS.references}
                  placeholder="Links to sites or competitors you like, and what you like about them."
                  value={values.references} onChange={(v) => set("references", v)} onBlur={() => blur("references")} error={showErr("references")} />
              </>
            )}

            {step === 2 && (
              <>
                <Choice id={fid("budget")} label="Budget" required options={budgetRanges} value={values.budget}
                  onChange={(v) => { set("budget", v); setTouched((t) => ({ ...t, budget: true })); }} error={showErr("budget")} />
                <Choice id={fid("timeline")} label="When should it launch?" required options={timelineOptions} value={values.timeline}
                  onChange={(v) => { set("timeline", v); setTouched((t) => ({ ...t, timeline: true })); }} error={showErr("timeline")} />
                <Choice id={fid("readiness")} label="When would you like to start?" required options={readinessOptions} value={values.readiness}
                  onChange={(v) => { set("readiness", v); setTouched((t) => ({ ...t, readiness: true })); }} error={showErr("readiness")} />
                <Multi id={fid("materials")} label="What do you already have?" options={materialOptions} value={values.materials} onToggle={(v) => toggle("materials", v)} />
                <Choice id={fid("contactPref")} label="How should we contact you?" required options={contactOptions} value={values.contactPref}
                  onChange={(v) => { set("contactPref", v); setTouched((t) => ({ ...t, contactPref: true })); }} error={showErr("contactPref")}
                  hint={values.contactPref && values.contactPref !== "Email" && !values.phone ? "Add your phone number in step 1." : undefined} />
                <Choice id={fid("source")} label="How did you hear about us?" optional options={sourceOptions} value={values.source}
                  onChange={(v) => set("source", values.source === v ? "" : v)} error={showErr("source")} />
              </>
            )}

            {step === 3 && (
              <div className="space-y-8 sm:col-span-2">
                {briefRows(normalizeBrief(values)).map((sec, i) => (
                  <section key={sec.section} aria-label={sec.section} className="border-t border-line pt-6">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="eyebrow text-paper/80">{sec.section}</h3>
                      <button type="button" onClick={() => goTo(i)} className="text-sm text-paper/60 underline underline-offset-4 hover:text-paper">
                        Edit
                      </button>
                    </div>
                    <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 text-sm sm:grid-cols-[11rem_1fr]">
                      {sec.rows.map(([k, v]) => (
                        <div key={k} className="contents">
                          <dt className="text-paper/50">{k}</dt>
                          <dd className="whitespace-pre-wrap break-words text-paper/85">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                ))}
              </div>
            )}
          </motion.fieldset>
        </AnimatePresence>

        {/* Honeypot — hidden from people and assistive tech */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            Homepage
            <input type="text" name="homepage" tabIndex={-1} autoComplete="off" defaultValue="" />
          </label>
        </div>

        <div className="mt-12 flex flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => goTo(step - 1)}
              disabled={submitting}
              className="inline-flex h-11 items-center gap-2 self-start text-sm text-paper/70 transition-colors hover:text-paper"
            >
              <ArrowLeft aria-hidden strokeWidth={1.5} className="size-4" /> Back
            </button>
          ) : (
            <p className="max-w-xs text-xs leading-relaxed text-paper/55">Takes about 3 minutes. Your details are only used to reply to your request.</p>
          )}
          <Button type="submit" size="lg" disabled={submitting} icon={!submitting} aria-busy={submitting}>
            {submitting ? (
              <span className="flex items-center gap-3">
                <LoaderCircle aria-hidden className="size-4 animate-spin" />
                Sending…
              </span>
            ) : last ? (
              "Send project brief"
            ) : (
              "Continue"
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
              <AlertTriangle aria-hidden strokeWidth={1.5} className="mt-0.5 size-5 shrink-0" />
              <div>
                <p className="font-medium text-paper">{status.notConfigured ? "Brief not sent" : "Something went wrong"}</p>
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
    </div>
  );
}

/* ───────────────────────────── field building blocks ───────────────────────────── */

function Label({ htmlFor, id, children, required, optional }: { htmlFor?: string; id?: string; children: ReactNode; required?: boolean; optional?: boolean }) {
  const Tag = htmlFor ? "label" : "span";
  return (
    <Tag htmlFor={htmlFor} id={id} className="eyebrow block">
      {children} {required && <span aria-hidden>*</span>}
      {optional && <span className="normal-case tracking-normal text-paper/55">(optional)</span>}
    </Tag>
  );
}

function ErrorText({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <motion.p id={id} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-2 flex items-center gap-2 text-sm text-paper/85">
      <AlertTriangle aria-hidden strokeWidth={1.75} className="size-3.5 shrink-0" />
      {children}
    </motion.p>
  );
}

type TextFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  error?: string;
  required?: boolean;
  optional?: boolean;
  className?: string;
} & Pick<React.InputHTMLAttributes<HTMLInputElement>, "type" | "inputMode" | "autoComplete" | "placeholder" | "maxLength">;

function TextField({ id, label, value, onChange, onBlur, error, required, optional, className, ...input }: TextFieldProps) {
  return (
    <div className={cn("min-w-0", className)}>
      <Label htmlFor={id} required={required} optional={optional}>
        {label}
      </Label>
      <input
        id={id}
        className="field"
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        {...input}
      />
      <ErrorText id={`${id}-error`}>{error}</ErrorText>
    </div>
  );
}

function TextArea({
  id, label, value, onChange, onBlur, error, required, optional, rows, maxLength, placeholder,
}: Omit<TextFieldProps, "type" | "inputMode" | "autoComplete"> & { rows: number }) {
  return (
    <div className="min-w-0 sm:col-span-2">
      <div className="flex items-baseline justify-between gap-4">
        <Label htmlFor={id} required={required} optional={optional}>
          {label}
        </Label>
        <span className="font-mono text-[0.68rem] text-paper/55" aria-hidden>
          {value.length}/{maxLength}
        </span>
      </div>
      <textarea
        id={id}
        className="field resize-y"
        required={required}
        rows={rows}
        maxLength={maxLength}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        data-lenis-prevent
      />
      <ErrorText id={`${id}-error`}>{error}</ErrorText>
    </div>
  );
}

function Pill({ on, children, ...rest }: { on: boolean; children: ReactNode } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={cn(
        "min-h-11 rounded-full border px-4 py-2 text-left text-sm transition-colors duration-300",
        on ? "border-paper bg-paper text-ink" : "border-line-strong text-paper/70 hover:border-paper/50 hover:text-paper",
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

/** Single choice as pill buttons (a radio group). The first pill carries the id so errors can focus it. */
function Choice({
  id, label, options, value, onChange, error, required, optional, hint,
}: {
  id: string;
  label: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
  error?: string;
  required?: boolean;
  optional?: boolean;
  hint?: string;
}) {
  return (
    <div className="min-w-0 sm:col-span-2">
      <Label id={`${id}-label`} required={required} optional={optional}>
        {label}
      </Label>
      <div role="radiogroup" aria-labelledby={`${id}-label`} aria-describedby={error ? `${id}-error` : undefined} className="mt-4 flex flex-wrap gap-2">
        {options.map((o, i) => (
          <Pill key={o} id={i === 0 ? id : undefined} role="radio" aria-checked={value === o} on={value === o} onClick={() => onChange(o)}>
            {o}
          </Pill>
        ))}
      </div>
      {hint && !error && <p className="mt-2 text-sm text-paper/60">{hint}</p>}
      <ErrorText id={`${id}-error`}>{error}</ErrorText>
    </div>
  );
}

function Multi({ id, label, options, value, onToggle }: { id: string; label: string; options: readonly string[]; value: string[]; onToggle: (v: string) => void }) {
  return (
    <div className="min-w-0 sm:col-span-2">
      <Label id={`${id}-label`} optional>
        {label}
      </Label>
      <div role="group" aria-labelledby={`${id}-label`} className="mt-4 flex flex-wrap gap-2">
        {options.map((o) => (
          <Pill key={o} aria-pressed={value.includes(o)} on={value.includes(o)} onClick={() => onToggle(o)}>
            {value.includes(o) && <Check aria-hidden strokeWidth={2} className="mr-1.5 inline size-3.5 -translate-y-px" />}
            {o}
          </Pill>
        ))}
      </div>
    </div>
  );
}
