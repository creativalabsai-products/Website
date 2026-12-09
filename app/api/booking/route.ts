import { NextResponse } from "next/server";
import { sendBookingEmail } from "@/lib/email";
import { rateLimit } from "@/lib/rate-limit";
import { bookingSchema, fieldErrors } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (!rateLimit(`booking:${ip}`, 5, 10 * 60 * 1000)) {
    return NextResponse.json(
      { ok: false, reason: "rate_limited", message: "Too many requests. Please try again shortly." },
      { status: 429 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, reason: "invalid", message: "Invalid request." }, { status: 400 });
  }

  const parsed = bookingSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, reason: "invalid", fields: fieldErrors(parsed.error), message: "Please check the highlighted fields." },
      { status: 400 },
    );
  }

  const data = parsed.data;

  if (data.website) {
    return NextResponse.json({ ok: true });
  }
  if (typeof data.startedAt === "number" && Date.now() - data.startedAt < 2000) {
    return NextResponse.json(
      { ok: false, reason: "invalid", message: "Please take a moment to review your details." },
      { status: 400 },
    );
  }

  const result = await sendBookingEmail(data);

  if (result.status === "not_configured") {
    return NextResponse.json(
      {
        ok: false,
        reason: "not_configured",
        message: "Online booking is not connected yet. Please email us directly and we'll arrange a time.",
      },
      { status: 503 },
    );
  }

  if (result.status === "error") {
    return NextResponse.json(
      { ok: false, reason: "send_failed", message: "We couldn't send your request. Please email us directly." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
