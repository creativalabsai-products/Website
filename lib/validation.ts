import { z } from "zod";
import { booking, contact } from "@/lib/content";

const name = z
  .string()
  .trim()
  .min(2, "Please enter your full name.")
  .max(120, "Name is too long.");

const email = z
  .string()
  .trim()
  .min(1, "Please enter your email.")
  .max(200, "Email is too long.")
  .email("Please enter a valid email address.");

const company = z
  .string()
  .trim()
  .min(2, "Please enter your company or organisation.")
  .max(160, "Company name is too long.");

const honeypot = z.string().max(0).optional().or(z.literal(""));
const startedAt = z.number().finite().optional();

function todayInIST(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function addDays(date: string, days: number): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export const bookingSchema = z.object({
  fullName: name,
  email,
  company,
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a preferred date.")
    .refine((value) => !Number.isNaN(new Date(`${value}T00:00:00Z`).getTime()), "Please choose a valid date.")
    .refine((value) => value >= todayInIST(), "Please choose a date from today onward.")
    .refine((value) => value <= addDays(todayInIST(), 180), "Please choose a date within the next six months."),
  time: z.enum(booking.times as [string, ...string[]], {
    message: "Please choose a preferred time.",
  }),
  purpose: z.enum(booking.purposes as unknown as [string, ...string[]], {
    message: "Please choose a meeting purpose.",
  }),
  website: honeypot,
  startedAt,
});

export type BookingInput = z.infer<typeof bookingSchema>;

export const contactSchema = z.object({
  fullName: name,
  email,
  company,
  industry: z.enum(contact.industries as unknown as [string, ...string[]], {
    message: "Please select an industry.",
  }),
  build: z.enum(contact.buildOptions as unknown as [string, ...string[]], {
    message: "Please select what you'd like to build.",
  }),
  description: z
    .string()
    .trim()
    .min(20, "Please share a little more detail (at least 20 characters).")
    .max(3000, "Description is too long."),
  website: honeypot,
  startedAt,
});

export type ContactInput = z.infer<typeof contactSchema>;

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const flat: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!flat[key]) flat[key] = issue.message;
  }
  return flat;
}
