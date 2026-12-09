"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CalendarCheck, Check, Loader2 } from "lucide-react";
import { booking } from "@/lib/content";
import { site } from "@/lib/site";
import { bookingSchema, fieldErrors } from "@/lib/validation";
import { Field, StatusBanner } from "@/components/ui/form";

type Status = "idle" | "sending" | "done" | "error";

const initial = {
  fullName: "",
  email: "",
  company: "",
  date: "",
  time: "",
  purpose: "",
};

function prettyDate(value: string) {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "long", year: "numeric" }).format(
    date,
  );
}

function todayInIST() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function BookingForm() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [fallback, setFallback] = useState(false);
  const [website, setWebsite] = useState("");
  const [minDate, setMinDate] = useState("");
  const [submitted, setSubmitted] = useState<{ date: string; time: string; purpose: string } | null>(null);
  const startedAt = useRef(Date.now());
  const reduce = useReducedMotion();

  useEffect(() => {
    setMinDate(todayInIST());
  }, []);

  const update = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [key]: event.target.value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const mailto = () => {
    const subject = encodeURIComponent("Consultation request — Creativa Labs");
    const body = encodeURIComponent(
      [
        "Hello Creativa Labs,",
        "",
        "I'd like to book a consultation.",
        "",
        `Name: ${form.fullName}`,
        `Company: ${form.company}`,
        `Preferred date: ${form.date || "Flexible"}`,
        `Preferred time: ${form.time ? `${form.time} IST` : "Flexible"}`,
        `Purpose: ${form.purpose || "To be discussed"}`,
      ].join("\n"),
    );
    return `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload = { ...form, website, startedAt: startedAt.current };
    const parsed = bookingSchema.safeParse(payload);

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
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json().catch(() => ({}));

      if (response.ok && data?.ok) {
        setSubmitted({ date: form.date, time: form.time, purpose: form.purpose });
        setStatus("done");
        setForm(initial);
        return;
      }

      if (data?.fields) setErrors(data.fields);
      setStatus("error");
      setFallback(data?.reason !== "invalid");
      setMessage(data?.message ?? "We couldn't send your request. Please try again or email us directly.");
    } catch {
      setStatus("error");
      setFallback(true);
      setMessage("We couldn't reach the server. Please check your connection or email us directly.");
    }
  }

  if (status === "done" && submitted) {
    return (
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="flex h-full min-h-[30rem] flex-col justify-center rounded-[1.75rem] border border-line bg-white p-8 md:p-10"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-wine text-cream">
          <Check size={22} strokeWidth={2} />
        </span>
        <h3 className="mt-8 text-2xl text-ink md:text-[1.8rem]">Request received.</h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
          Thank you. Your consultation request has been sent to our team — we&apos;ll confirm your slot by email.
        </p>
        <dl className="mt-8 space-y-3 border-t border-line pt-6 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Preferred date</dt>
            <dd className="font-medium text-ink">{prettyDate(submitted.date)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Preferred time</dt>
            <dd className="font-medium text-ink">{submitted.time} IST</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Purpose</dt>
            <dd className="max-w-[60%] text-right font-medium text-ink">{submitted.purpose}</dd>
          </div>
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setSubmitted(null);
              startedAt.current = Date.now();
            }}
            className="btn btn-outline !h-11 text-[13px]"
          >
            Send another request
          </button>
          <a href={`mailto:${site.email}`} className="btn btn-wine !h-11 text-[13px]">
            Email the team
            <ArrowUpRight size={15} strokeWidth={1.8} />
          </a>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="relative rounded-[1.75rem] border border-line bg-white p-6 shadow-[0_30px_80px_-50px_rgba(20,16,14,0.4)] md:p-9"
    >
      <div className="mb-7 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cream text-wine">
            <CalendarCheck size={18} strokeWidth={1.6} />
          </span>
          <div>
            <p className="text-[13px] font-medium text-ink">Free consultation</p>
            <p className="text-[11px] text-muted">30–45 minutes · Video or phone</p>
          </div>
        </div>
        <span className="hidden text-[10px] uppercase tracking-[0.2em] text-ink/30 sm:block">01 request</span>
      </div>

      {status === "error" && message ? (
        <div className="mb-6">
          <StatusBanner message={message}>
            {fallback ? (
              <a
                href={mailto()}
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
        <Field label="Full name" htmlFor="bk-name" error={errors.fullName}>
          <input
            id="bk-name"
            name="fullName"
            autoComplete="name"
            placeholder="Your name"
            value={form.fullName}
            onChange={update("fullName")}
            className="field-input"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "bk-name-error" : undefined}
          />
        </Field>
        <Field label="Work email" htmlFor="bk-email" error={errors.email}>
          <input
            id="bk-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={form.email}
            onChange={update("email")}
            className="field-input"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "bk-email-error" : undefined}
          />
        </Field>
        <Field label="Company" htmlFor="bk-company" error={errors.company}>
          <input
            id="bk-company"
            name="company"
            autoComplete="organization"
            placeholder="Company name"
            value={form.company}
            onChange={update("company")}
            className="field-input"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "bk-company-error" : undefined}
          />
        </Field>
        <Field label="Meeting purpose" htmlFor="bk-purpose" error={errors.purpose}>
          <div className="select-wrap">
            <select
              id="bk-purpose"
              name="purpose"
              value={form.purpose}
              onChange={update("purpose")}
              className="field-input"
              aria-invalid={Boolean(errors.purpose)}
              aria-describedby={errors.purpose ? "bk-purpose-error" : undefined}
            >
              <option value="" disabled>
                Select a purpose
              </option>
              {booking.purposes.map((purpose) => (
                <option key={purpose} value={purpose}>
                  {purpose}
                </option>
              ))}
            </select>
          </div>
        </Field>
        <Field label="Preferred date" htmlFor="bk-date" error={errors.date}>
          <input
            id="bk-date"
            name="date"
            type="date"
            min={minDate || undefined}
            value={form.date}
            onChange={update("date")}
            className="field-input"
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? "bk-date-error" : undefined}
          />
        </Field>
        <Field label="Preferred time (IST)" htmlFor="bk-time" error={errors.time}>
          <div className="select-wrap">
            <select
              id="bk-time"
              name="time"
              value={form.time}
              onChange={update("time")}
              className="field-input"
              aria-invalid={Boolean(errors.time)}
              aria-describedby={errors.time ? "bk-time-error" : undefined}
            >
              <option value="" disabled>
                Select a time
              </option>
              {booking.times.map((time) => (
                <option key={time} value={time}>
                  {time} IST
                </option>
              ))}
            </select>
          </div>
        </Field>
      </div>

      <div aria-hidden className="pointer-events-none absolute -left-[9999px] top-0 h-px w-px overflow-hidden">
        <label htmlFor="bk-website">Website</label>
        <input
          id="bk-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      <button type="submit" disabled={status === "sending"} className="btn btn-wine mt-7 w-full disabled:opacity-70">
        {status === "sending" ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Sending request…
          </>
        ) : (
          <>
            Book a Free Consultation
            <ArrowUpRight size={16} strokeWidth={1.8} />
          </>
        )}
      </button>

      <p className="mt-4 text-center text-[11px] leading-relaxed text-muted">
        By submitting, you agree to our{" "}
        <a href="/privacy" className="underline decoration-line underline-offset-4 hover:text-ink">
          Privacy Policy
        </a>
        . No obligation, no spam.
      </p>
    </form>
  );
}
