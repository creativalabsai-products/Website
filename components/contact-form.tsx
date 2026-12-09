"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Loader2, Send } from "lucide-react";
import { contact } from "@/lib/content";
import { site } from "@/lib/site";
import { contactSchema, fieldErrors } from "@/lib/validation";
import { Field, StatusBanner } from "@/components/ui/form";

type Status = "idle" | "sending" | "done" | "error";

const initial = {
  fullName: "",
  email: "",
  company: "",
  industry: "",
  build: "",
  description: "",
};

export function ContactForm() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [fallback, setFallback] = useState(false);
  const [website, setWebsite] = useState("");
  const startedAt = useRef(Date.now());
  const reduce = useReducedMotion();

  const update =
    (key: keyof typeof form) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [key]: event.target.value }));
      setErrors((prev) => {
        if (!prev[key]) return prev;
        const next = { ...prev };
        delete next[key];
        return next;
      });
    };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload = { ...form, website, startedAt: startedAt.current };
    const parsed = contactSchema.safeParse(payload);

    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      setStatus("error");
      setFallback(false);
      setMessage("Please review the highlighted fields.");
      return;
    }

    setErrors({});
    setStatus("sending");
    setMessage("");
    setFallback(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json().catch(() => ({}));

      if (response.ok && data?.ok) {
        setStatus("done");
        setForm(initial);
        return;
      }

      if (data?.fields) setErrors(data.fields);
      setStatus("error");
      setFallback(data?.reason !== "invalid");
      setMessage(data?.message ?? "We couldn't send your enquiry. Please try again or email us directly.");
    } catch {
      setStatus("error");
      setFallback(true);
      setMessage("We couldn't reach the server. Please check your connection or email us directly.");
    }
  }

  if (status === "done") {
    return (
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="flex h-full min-h-[28rem] flex-col justify-center rounded-[1.75rem] border border-line bg-white p-8 md:p-10"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-wine text-cream">
          <Check size={22} strokeWidth={2} />
        </span>
        <h3 className="mt-8 text-2xl text-ink md:text-[1.8rem]">Message sent.</h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
          Thank you for reaching out. Your enquiry is on its way to our team — we&apos;ll be in touch by email.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              startedAt.current = Date.now();
            }}
            className="btn btn-outline !h-11 text-[13px]"
          >
            Send another message
          </button>
          <a href="/#book" className="btn btn-wine !h-11 text-[13px]">
            Book a consultation
            <ArrowUpRight size={15} strokeWidth={1.8} />
          </a>
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative rounded-[1.75rem] border border-line bg-white p-6 md:p-8">
      {status === "error" && message ? (
        <div className="mb-6">
          <StatusBanner message={message}>
            {fallback ? (
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent("Project enquiry — Creativa Labs")}`}
                className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-wine underline decoration-wine/40 underline-offset-4 hover:decoration-wine"
              >
                Email {site.email}
                <ArrowUpRight size={12} strokeWidth={2} />
              </a>
            ) : null}
          </StatusBanner>
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="ct-name" error={errors.fullName}>
          <input
            id="ct-name"
            name="fullName"
            autoComplete="name"
            placeholder="Your name"
            value={form.fullName}
            onChange={update("fullName")}
            className="field-input"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "ct-name-error" : undefined}
          />
        </Field>
        <Field label="Work email" htmlFor="ct-email" error={errors.email}>
          <input
            id="ct-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={form.email}
            onChange={update("email")}
            className="field-input"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "ct-email-error" : undefined}
          />
        </Field>
        <Field label="Company / Organisation" htmlFor="ct-company" error={errors.company}>
          <input
            id="ct-company"
            name="company"
            autoComplete="organization"
            placeholder="Company name"
            value={form.company}
            onChange={update("company")}
            className="field-input"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "ct-company-error" : undefined}
          />
        </Field>
        <Field label="Industry" htmlFor="ct-industry" error={errors.industry}>
          <div className="select-wrap">
            <select
              id="ct-industry"
              name="industry"
              value={form.industry}
              onChange={update("industry")}
              className="field-input"
              aria-invalid={Boolean(errors.industry)}
              aria-describedby={errors.industry ? "ct-industry-error" : undefined}
            >
              <option value="" disabled>
                Select your industry
              </option>
              {contact.industries.map((industry) => (
                <option key={industry} value={industry}>
                  {industry}
                </option>
              ))}
            </select>
          </div>
        </Field>
        <Field label="What are you looking to build?" htmlFor="ct-build" error={errors.build} className="sm:col-span-2">
          <div className="select-wrap">
            <select
              id="ct-build"
              name="build"
              value={form.build}
              onChange={update("build")}
              className="field-input"
              aria-invalid={Boolean(errors.build)}
              aria-describedby={errors.build ? "ct-build-error" : undefined}
            >
              <option value="" disabled>
                Select an option
              </option>
              {contact.buildOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </Field>
        <Field label="Brief description" htmlFor="ct-description" error={errors.description} className="sm:col-span-2">
          <textarea
            id="ct-description"
            name="description"
            rows={4}
            placeholder="Tell us about the challenge, the context and what success would look like."
            value={form.description}
            onChange={update("description")}
            className="field-input"
            aria-invalid={Boolean(errors.description)}
            aria-describedby={errors.description ? "ct-description-error" : undefined}
          />
        </Field>
      </div>

      <div aria-hidden className="pointer-events-none absolute -left-[9999px] top-0 h-px w-px overflow-hidden">
        <label htmlFor="ct-website">Website</label>
        <input
          id="ct-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      <button type="submit" disabled={status === "sending"} className="btn btn-wine mt-6 w-full disabled:opacity-70">
        {status === "sending" ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Sending enquiry…
          </>
        ) : (
          <>
            Send Enquiry
            <Send size={15} strokeWidth={1.8} />
          </>
        )}
      </button>

      <p className="mt-4 text-center text-[11px] leading-relaxed text-muted">
        By submitting, you agree to our{" "}
        <a href="/privacy" className="underline decoration-line underline-offset-4 hover:text-ink">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
}
