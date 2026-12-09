# Creativa Labs — Website

Single-page marketing site for Creativa Labs, built with the Next.js App Router,
TypeScript, Tailwind CSS v4, Framer Motion and React Three Fiber.

## Stack

- Next.js 15 (App Router) + React 19, TypeScript strict
- Tailwind CSS v4 with brand tokens defined in `app/globals.css`
- Framer Motion + Lenis for scroll and reveal motion
- React Three Fiber / Drei for the interactive hero scene (with static fallback)
- Zod for shared client/server validation, Resend for email delivery

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run typecheck   # tsc --noEmit
npm run build       # production build
npm start           # serve the production build
```

## Environment

Copy `.env.example` to `.env.local` and fill in what you need.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL used in metadata, sitemap and emails. Defaults to `https://creativalabs.vercel.app`. |
| `RESEND_API_KEY` | Resend API key. Forms return a transparent "not configured" state until this is set. |
| `EMAIL_FROM` | Sender identity, e.g. `Creativa Labs <onboarding@resend.dev>` (or a verified custom domain). |
| `BOOKING_TO_EMAIL` | Inbox that receives consultation requests. |
| `CONTACT_TO_EMAIL` | Inbox that receives project enquiries. |
| `NEXT_PUBLIC_LINKEDIN_URL` | Optional. Social links are hidden while empty. |
| `NEXT_PUBLIC_GITHUB_URL` | Optional. Social links are hidden while empty. |

## Forms

Both forms (booking and contact) share the same pipeline:

1. In-memory rate limiting (5 requests / 10 minutes per IP)
2. Zod schema validation on the server, with matching client-side checks
3. Honeypot field and submission-timing checks
4. Resend delivery with a branded HTML email and `replyTo` set to the requester

Until `RESEND_API_KEY` is configured, submissions return HTTP 503 with
`{ ok: false, reason: "not_configured" }` and the UI shows a direct email
fallback instead of claiming success. No enquiry is silently dropped.

Rate limiting is per-process and intended as a baseline; put a shared limiter
(e.g. Upstash) in front if you deploy behind multiple instances.

## Content and branding

- All site copy lives in `lib/content.ts`; nav links and site metadata in `lib/site.ts`.
- Logos, marks, textures and the OG image live in `public/brand/` and `app/`.
  The logo is used as-is from the supplied brand assets; do not re-create it in text or icons.

## Deployment

Deploy to Vercel (or any Node host) and set the environment variables above.
Add the production domain to Resend and verify it before enabling the forms.
Security headers (CSP, HSTS, frame options, permissions policy) are configured
in `next.config.ts`; the development-only `'unsafe-eval'` CSP exception is not
included in production builds.

## Accessibility

Reduced-motion preferences disable Lenis, reveal animations and the animated 3D
hero (a static brand core is shown instead). The site includes a skip link,
keyboard-operable navigation, focus styles, labelled form fields and a static
no-WebGL fallback.
