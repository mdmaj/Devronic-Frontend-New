"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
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

const inputCls = (hasError: boolean) =>
  cn(
    "h-[3.25rem] w-full rounded-xl border bg-white px-4 text-navy-900 placeholder:text-muted/70 outline-none transition focus:border-royal-600 focus:ring-4 focus:ring-royal-600/15",
    hasError ? "border-red-500" : "border-navy-200",
  );

const FIELD_ORDER: (keyof Omit<FormState, "website">)[] = ["firstName", "lastName", "email", "phone", "service", "message"];

/**
 * Declared at module scope on purpose: a component defined inside ContactForm
 * would be a new type on every keystroke, remounting the inputs and dropping focus.
 */
function Field({
  id, label, error, children,
}: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-navy-800">{label}</label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm font-medium text-red-600">{error}</p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const params = useSearchParams();
  const preselect = useMemo(() => {
    const slug = params.get("service");
    return OPTIONS.some((o) => o.value === slug) ? (slug as string) : "";
  }, [params]);

  const [form, setForm] = useState<FormState>({ ...initial, service: preselect });
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const v = validate(form);
    setErrors(v);
    if (Object.keys(v).length > 0) {
      const firstInvalid = FIELD_ORDER.find((key) => v[key]);
      if (firstInvalid) document.getElementById(firstInvalid)?.focus();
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
    <form onSubmit={onSubmit} noValidate aria-describedby="form-status">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="firstName" label="First Name *" error={errors.firstName}>
          <input id="firstName" name="firstName" autoComplete="given-name" placeholder="First Name *" value={form.firstName} onChange={set("firstName")}
            aria-invalid={!!errors.firstName} aria-describedby={errors.firstName ? "firstName-error" : undefined} className={inputCls(!!errors.firstName)} />
        </Field>
        <Field id="lastName" label="Last Name *" error={errors.lastName}>
          <input id="lastName" name="lastName" autoComplete="family-name" placeholder="Last Name *" value={form.lastName} onChange={set("lastName")}
            aria-invalid={!!errors.lastName} aria-describedby={errors.lastName ? "lastName-error" : undefined} className={inputCls(!!errors.lastName)} />
        </Field>
        <Field id="email" label="Email Address *" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="Email Address *" value={form.email} onChange={set("email")}
            aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} className={inputCls(!!errors.email)} />
        </Field>
        <Field id="phone" label="Phone Number *" error={errors.phone}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="Phone Number *" value={form.phone} onChange={set("phone")}
            aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} className={inputCls(!!errors.phone)} />
        </Field>
        <div className="sm:col-span-2">
          <Field id="service" label="Select Service *" error={errors.service}>
            <select id="service" name="service" value={form.service} onChange={set("service")}
              aria-invalid={!!errors.service} aria-describedby={errors.service ? "service-error" : undefined} className={cn(inputCls(!!errors.service), "appearance-none")}>
              <option value="">Select a service</option>
              {OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field id="message" label="Tell us about your project *" error={errors.message}>
            <textarea id="message" name="message" rows={5} placeholder="Tell us about your project *" value={form.message} onChange={set("message")}
              aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined}
              className={cn(inputCls(!!errors.message), "h-auto py-3.5 leading-relaxed")} />
          </Field>
        </div>
      </div>

      {/* Honeypot — bots fill this; humans never see it. */}
      <div aria-hidden className="hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} />
      </div>

      <div id="form-status" aria-live="polite">
        {status === "success" && (
          <p className="mt-6 rounded-xl bg-emerald-50 px-5 py-4 font-medium text-emerald-800">✓ Thank you! We&apos;ll get back to you within 24 hours.</p>
        )}
        {status === "error" && (
          <p className="mt-6 rounded-xl bg-red-50 px-5 py-4 font-medium text-red-700">✗ Something went wrong. Please try again.</p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        aria-busy={status === "sending"}
        className="mt-8 inline-flex min-h-[3.25rem] items-center rounded-full bg-royal-600 px-10 font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-royal-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
