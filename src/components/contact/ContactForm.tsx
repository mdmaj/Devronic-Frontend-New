"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CircleAlert, CircleCheck } from "lucide-react";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

const OPTIONS = [...services.map((s) => ({ value: s.slug, label: s.title })), { value: "other", label: "Other" }];

interface FormState {
  firstName: string; lastName: string; email: string; phone: string; service: string; message: string; website: string;
}

const initial: FormState = { firstName: "", lastName: "", email: "", phone: "", service: "", message: "", website: "" };

function validate(f: FormState): Partial<Record<keyof Omit<FormState, "website">, string>> {
  const errors: Partial<Record<keyof Omit<FormState, "website">, string>> = {};
  if (!f.firstName.trim()) errors.firstName = "First name is required";
  if (!f.lastName.trim()) errors.lastName = "Last name is required";
  if (!f.email.trim()) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) errors.email = "Please enter a valid email";
  const digits = f.phone.replace(/[^\d]/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
  if (!f.phone.trim()) errors.phone = "Phone number is required";
  else if (digits.length !== 10) errors.phone = "Phone must be 10 digits";
  if (!f.service) errors.service = "Please select a service";
  if (!f.message.trim()) errors.message = "Message is required";
  else if (f.message.trim().length < 10) errors.message = "Message must be at least 10 characters";
  return errors;
}

const inputCls = (hasError: boolean, compact = false, multiline = false) =>
  cn(
    "w-full border bg-surface text-strong placeholder:text-muted/70 outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/20",
    multiline
      ? compact
        ? "rounded-lg px-3.5 py-2.5 text-base leading-relaxed"
        : "rounded-xl px-4 py-3.5 text-base leading-relaxed"
      : compact
        ? "h-11 rounded-lg px-3.5 text-base"
        : "h-[3.25rem] rounded-xl px-4 text-base",
    hasError ? "border-danger-line" : "border-line-strong",
  );

const FIELD_ORDER: (keyof Omit<FormState, "website">)[] = ["firstName", "lastName", "email", "phone", "service", "message"];

/**
 * Declared at module scope on purpose: a component defined inside ContactForm
 * would be a new type on every keystroke, remounting the inputs and dropping focus.
 */
function Field({
  id, label, error, compact = false, children,
}: { id: string; label: string; error?: string; compact?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className={cn("block font-semibold text-strong", compact ? "mb-1.5 type-meta" : "mb-2 type-small")}>{label}</label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className={cn("font-medium text-danger", compact ? "mt-1.5 text-xs" : "mt-2 text-sm")}>{error}</p>
      )}
    </div>
  );
}

export default function ContactForm({
  compact = false,
  idPrefix,
}: {
  compact?: boolean;
  /** Unique per form instance so labels and errors stay associated correctly. */
  idPrefix: string;
}) {
  const fieldId = (name: string) => `${idPrefix}-${name}`;

  const [preselect, setPreselect] = useState("");
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  // The form renders on the server (no Suspense fallback / layout shift); the
  // optional ?service= prefill is applied after mount once the URL is available.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("service");
    if (slug && OPTIONS.some((o) => o.value === slug)) {
      setPreselect(slug);
      setForm((f) => ({ ...f, service: slug }));
    }
  }, []);

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const v = validate(form);
    setErrors(v);
    if (Object.keys(v).length > 0) {
      const firstInvalid = FIELD_ORDER.find((key) => v[key]);
      if (firstInvalid) document.getElementById(fieldId(firstInvalid))?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("send failed");
      setStatus("success");
      setForm({ ...initial, service: preselect });
      window.setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-describedby={fieldId("form-status")}>
      <div className={cn("grid sm:grid-cols-2", compact ? "gap-3.5 sm:gap-4" : "gap-6")}>
        <Field id={fieldId("firstName")} label="First Name *" error={errors.firstName} compact={compact}>
          <input id={fieldId("firstName")} name="firstName" autoComplete="given-name" placeholder="First Name *" value={form.firstName} onChange={set("firstName")}
            aria-invalid={!!errors.firstName} aria-describedby={errors.firstName ? fieldId("firstName-error") : undefined} className={inputCls(!!errors.firstName, compact)} />
        </Field>
        <Field id={fieldId("lastName")} label="Last Name *" error={errors.lastName} compact={compact}>
          <input id={fieldId("lastName")} name="lastName" autoComplete="family-name" placeholder="Last Name *" value={form.lastName} onChange={set("lastName")}
            aria-invalid={!!errors.lastName} aria-describedby={errors.lastName ? fieldId("lastName-error") : undefined} className={inputCls(!!errors.lastName, compact)} />
        </Field>
        <Field id={fieldId("email")} label="Email Address *" error={errors.email} compact={compact}>
          <input id={fieldId("email")} name="email" type="email" autoComplete="email" placeholder="Email Address *" value={form.email} onChange={set("email")}
            aria-invalid={!!errors.email} aria-describedby={errors.email ? fieldId("email-error") : undefined} className={inputCls(!!errors.email, compact)} />
        </Field>
        <Field id={fieldId("phone")} label="Phone Number *" error={errors.phone} compact={compact}>
          <input id={fieldId("phone")} name="phone" type="tel" autoComplete="tel" placeholder="Phone Number *" value={form.phone} onChange={set("phone")}
            aria-invalid={!!errors.phone} aria-describedby={errors.phone ? fieldId("phone-error") : undefined} className={inputCls(!!errors.phone, compact)} />
        </Field>
        <div className="sm:col-span-2">
          <Field id={fieldId("service")} label="Select Service *" error={errors.service} compact={compact}>
            <select id={fieldId("service")} name="service" value={form.service} onChange={set("service")}
              aria-invalid={!!errors.service} aria-describedby={errors.service ? fieldId("service-error") : undefined} className={cn(inputCls(!!errors.service, compact), "appearance-none")}>
              <option value="">Select a service</option>
              {OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field id={fieldId("message")} label="Tell us about your project *" error={errors.message} compact={compact}>
            <textarea id={fieldId("message")} name="message" rows={compact ? 3 : 5} placeholder="Tell us about your project *" value={form.message} onChange={set("message")}
              aria-invalid={!!errors.message} aria-describedby={errors.message ? fieldId("message-error") : undefined}
              className={inputCls(!!errors.message, compact, true)} />
          </Field>
        </div>
      </div>

      {/* Honeypot — bots fill this; humans never see it. */}
      <div aria-hidden className="hidden">
        <label htmlFor={fieldId("website")}>Website</label>
        <input id={fieldId("website")} name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} />
      </div>

      <div id={fieldId("form-status")} aria-live="polite">
        {status === "success" && (
          <p className={cn("flex items-start gap-2.5 rounded-xl bg-success-bg font-medium text-success", compact ? "mt-4 px-4 py-3 text-sm" : "mt-6 px-5 py-4")}>
            <CircleCheck className={cn("shrink-0", compact ? "mt-0.5 h-4 w-4" : "mt-0.5 h-5 w-5")} aria-hidden />
            Thank you! We&apos;ll get back to you within 24 hours.
          </p>
        )}
        {status === "error" && (
          <p className={cn("flex items-start gap-2.5 rounded-xl bg-danger-bg font-medium text-danger", compact ? "mt-4 px-4 py-3 text-sm" : "mt-6 px-5 py-4")}>
            <CircleAlert className={cn("shrink-0", compact ? "mt-0.5 h-4 w-4" : "mt-0.5 h-5 w-5")} aria-hidden />
            Something went wrong. Please try again.
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        aria-busy={status === "sending"}
        className={cn(
          "inline-flex items-center justify-center rounded-full bg-brand font-semibold text-on-brand shadow-md transition-all hover:-translate-y-0.5 hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60",
          compact ? "mt-5 min-h-11 px-7 type-btn" : "mt-8 min-h-[3.25rem] px-10 type-btn-lg",
        )}
      >
        {status === "sending" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
