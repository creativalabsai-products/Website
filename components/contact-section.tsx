import Image from "next/image";
import { Globe2, Mail, MapPin } from "lucide-react";
import { contact } from "@/lib/content";
import { site } from "@/lib/site";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/ui/reveal";

const rows = [
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: Globe2, label: "Website", value: site.website, href: `https://${site.website}` },
  { icon: MapPin, label: "Location", value: "India · Global engagements" },
];

export function ContactSection() {
  return (
    <section id="contact" className="relative scroll-mt-24 bg-cream-soft py-24 md:py-32">
      <div className="container-x grid gap-6 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-5">
          <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] bg-wine p-8 text-cream md:p-10">
            <Image
              src="/brand/texture-silk.jpg"
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 520px"
              className="object-cover opacity-[0.35]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(150deg,rgba(66,10,17,0.9)_10%,rgba(91,15,24,0.45)_65%,rgba(66,10,17,0.85))]" />
            <div aria-hidden className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-cream/10" />
            <div aria-hidden className="absolute -bottom-28 -left-10 h-72 w-72 rounded-full border border-cream/[0.08]" />

            <div className="relative z-10">
              <span className="eyebrow text-cream/50">
                <span className="eyebrow-dot bg-cream/60" />
                {contact.eyebrow}
              </span>
              <h2 className="mt-6 max-w-sm text-[2.4rem] leading-[1.02] text-cream md:text-[3rem]">
                {contact.title}
                <br />
                <span className="serif-accent text-sand">{contact.titleAccent}</span>
              </h2>
              <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-cream/65">{contact.body}</p>
            </div>

            <div className="relative z-10 mt-12">
              {rows.map((row) => {
                const Icon = row.icon;
                const inner = (
                  <>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cream/20 text-cream/80">
                      <Icon size={15} strokeWidth={1.6} />
                    </span>
                    <span className="flex flex-1 flex-col">
                      <span className="text-[9.5px] uppercase tracking-[0.26em] text-cream/40">{row.label}</span>
                      <span className="mt-1 text-[13.5px] text-cream/90">{row.value}</span>
                    </span>
                  </>
                );
                return row.href ? (
                  <a
                    key={row.label}
                    href={row.href}
                    className="flex items-center gap-3 border-t border-cream/15 py-4 transition-colors hover:bg-cream/5"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={row.label} className="flex items-center gap-3 border-t border-cream/15 py-4">
                    {inner}
                  </div>
                );
              })}
              <p className="border-t border-cream/15 pt-4 text-[10px] uppercase tracking-[0.22em] text-cream/35">
                {site.location}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="md:col-span-7">
          <Reveal delay={0.08}>
            <div className="mb-5 flex items-end justify-between gap-4 px-1">
              <p className="max-w-sm text-[13px] leading-relaxed text-muted">
                Share a few details and we&apos;ll take it from there. Every enquiry is read by our team.
              </p>
              <span className="hidden text-[10px] uppercase tracking-[0.22em] text-ink/30 sm:block">Project enquiry</span>
            </div>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
