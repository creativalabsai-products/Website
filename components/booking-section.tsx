import Image from "next/image";
import { booking } from "@/lib/content";
import { site } from "@/lib/site";
import { BookingForm } from "@/components/booking-form";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const steps = [
  { number: "01", title: "Share the context", body: "Tell us where the friction is, and what you're trying to achieve." },
  { number: "02", title: "A focused conversation", body: "We explore the challenge, the constraints and the opportunity." },
  { number: "03", title: "A clear next step", body: "You leave with a considered view of what's possible and how to start." },
];

export function BookingSection() {
  return (
    <section id="book" className="relative scroll-mt-24 overflow-hidden bg-cream py-24 md:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[30rem] w-[46rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.9),transparent_65%)]" />
        <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-wine/[0.05] blur-3xl" />
      </div>

      <div className="container-x relative z-10 grid gap-12 md:grid-cols-12 md:gap-14">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-32">
            <SectionHeading
              eyebrow={booking.eyebrow}
              title={
                <>
                  {booking.title}
                  <br />
                  <span className="serif-accent text-wine">{booking.titleAccent}</span>
                </>
              }
            />
            <Reveal delay={0.1}>
              <div className="mt-6 max-w-md space-y-3 text-[14.5px] leading-relaxed text-muted">
                {booking.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 22)}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-8 flex max-w-sm gap-3 border-l border-wine/30 pl-5 font-serif text-[1.05rem] italic leading-relaxed text-ink/70">
                <Image
                  src="/brand/mark-burgundy.png"
                  alt=""
                  width={324}
                  height={388}
                  className="mt-1 h-4 w-auto shrink-0 opacity-80"
                />
                {booking.note}
              </p>
            </Reveal>

            <div className="mt-10 hidden flex-col gap-5 sm:flex">
              {steps.map((step, index) => (
                <Reveal key={step.number} delay={0.06 * index}>
                  <div className="flex gap-4">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-white text-[10px] tracking-[0.08em] text-wine">
                      {step.number}
                    </span>
                    <div>
                      <p className="text-[13px] font-medium text-ink">{step.title}</p>
                      <p className="mt-1 max-w-xs text-[12.5px] leading-relaxed text-muted">{step.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-7">
          <Reveal delay={0.12}>
            <BookingForm />
          </Reveal>
          <p className="mt-4 text-center text-[11px] text-muted">
            Prefer email? Write to{" "}
            <a href={`mailto:${site.email}`} className="text-ink/70 underline decoration-line underline-offset-4">
              {site.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
