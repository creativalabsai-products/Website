import { Resend } from "resend";
import { site } from "@/lib/site";

type SendResult =
  | { status: "sent" }
  | { status: "not_configured" }
  | { status: "error"; error: string };

const apiKey = process.env.RESEND_API_KEY;
const from = process.env.EMAIL_FROM ?? "Creativa Labs <onboarding@resend.dev>";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function row(label: string, value: string, href?: string): string {
  const content = href
    ? `<a href="${escapeHtml(href)}" style="color:#5B0F18;text-decoration:none;">${escapeHtml(value)}</a>`
    : escapeHtml(value);
  return `<tr>
    <td style="padding:10px 0;border-bottom:1px solid #EFE4D4;color:#6B6058;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;width:150px;vertical-align:top;">${escapeHtml(
      label,
    )}</td>
    <td style="padding:10px 0;border-bottom:1px solid #EFE4D4;color:#14100E;font-size:15px;line-height:1.6;">${content}</td>
  </tr>`;
}

function shell(heading: string, rows: string, footerNote: string): string {
  return `<!doctype html>
<html>
  <body style="margin:0;padding:0;background:#F8F1E7;font-family:Inter,Segoe UI,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F8F1E7;padding:36px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#FFFFFF;border:1px solid #E4D6C3;border-radius:20px;overflow:hidden;">
            <tr>
              <td style="padding:28px 32px 20px;border-bottom:1px solid #EFE4D4;">
                <img src="${site.url}/brand/logo-black.png" width="82" alt="Creativa Labs" style="display:block;height:auto;" />
              </td>
            </tr>
            <tr>
              <td style="padding:28px 32px 8px;">
                <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#5B0F18;">New enquiry</p>
                <h1 style="margin:0 0 18px;font-size:23px;line-height:1.25;color:#14100E;font-weight:600;">${escapeHtml(
                  heading,
                )}</h1>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 32px 30px;">
                <p style="margin:0;color:#6B6058;font-size:12px;line-height:1.6;">${escapeHtml(footerNote)}</p>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 32px;background:#0B0B0B;">
                <p style="margin:0;color:#C9B49B;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;">Creativa Labs · Engineering Intelligence</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function text(lines: Array<[string, string]>): string {
  return lines.map(([label, value]) => `${label}: ${value}`).join("\n");
}

export async function sendBookingEmail(input: {
  fullName: string;
  email: string;
  company: string;
  date: string;
  time: string;
  purpose: string;
}): Promise<SendResult> {
  if (!apiKey) return { status: "not_configured" };

  const resend = new Resend(apiKey);
  const html = shell(
    "Consultation request",
    [
      row("Name", input.fullName),
      row("Email", input.email, `mailto:${input.email}`),
      row("Company", input.company),
      row("Preferred date", input.date),
      row("Preferred time", `${input.time} IST`),
      row("Purpose", input.purpose),
    ].join(""),
    "Reply directly to this email to confirm the consultation slot with the requester.",
  );

  try {
    const { error } = await resend.emails.send({
      from,
      to: [process.env.BOOKING_TO_EMAIL ?? site.email],
      replyTo: input.email,
      subject: `Consultation request — ${input.company} (${input.date}, ${input.time} IST)`,
      html,
      text: text([
        ["Name", input.fullName],
        ["Email", input.email],
        ["Company", input.company],
        ["Preferred date", input.date],
        ["Preferred time", `${input.time} IST`],
        ["Purpose", input.purpose],
      ]),
    });

    if (error) return { status: "error", error: error.message };
    return { status: "sent" };
  } catch (error) {
    return { status: "error", error: error instanceof Error ? error.message : "Unknown error" };
  }
}

export async function sendContactEmail(input: {
  fullName: string;
  email: string;
  company: string;
  industry: string;
  build: string;
  description: string;
}): Promise<SendResult> {
  if (!apiKey) return { status: "not_configured" };

  const resend = new Resend(apiKey);
  const html = shell(
    "Project enquiry",
    [
      row("Name", input.fullName),
      row("Email", input.email, `mailto:${input.email}`),
      row("Company", input.company),
      row("Industry", input.industry),
      row("Looking to build", input.build),
      row("Description", input.description),
    ].join(""),
    "Reply directly to this email to continue the conversation with the requester.",
  );

  try {
    const { error } = await resend.emails.send({
      from,
      to: [process.env.CONTACT_TO_EMAIL ?? site.email],
      replyTo: input.email,
      subject: `Project enquiry — ${input.company}`,
      html,
      text: text([
        ["Name", input.fullName],
        ["Email", input.email],
        ["Company", input.company],
        ["Industry", input.industry],
        ["Looking to build", input.build],
        ["Description", input.description],
      ]),
    });

    if (error) return { status: "error", error: error.message };
    return { status: "sent" };
  } catch (error) {
    return { status: "error", error: error instanceof Error ? error.message : "Unknown error" };
  }
}
