import Image from "next/image";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { footer } from "@/lib/content";
import { navLinks, site } from "@/lib/site";
import { LogoStacked } from "@/components/ui/logo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-black text-cream">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Image
          src="/brand/texture-marble.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-20 [mask-image:linear-gradient(180deg,black,transparent_75%)]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#0b0b0b_0%,rgba(11,11,11,0.85)_45%,#0b0b0b_100%)]" />
        <div className="absolute -left-40 top-0 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(91,15,24,0.35),transparent_65%)]" />
      </div>

      <div className="container-x relative z-10 pt-20 md:pt-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <LogoStacked tone="light" className="h-24 w-auto" />
            <p className="serif-accent mt-8 max-w-xs text-[1.6rem] leading-[1.3] text-cream/90">
              {footer.statement}
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-7 inline-flex items-center gap-2 border-b border-cream/20 pb-1 text-[13.5px] text-cream/75 transition-colors hover:border-cream hover:text-cream"
            >
              <Mail size={14} strokeWidth={1.6} />
              {site.email}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-4">
            {footer.columns.map((column) => (
              <nav key={column.title} aria-label={column.title} className="flex flex-col gap-3.5">
                <p className="text-[9.5px] uppercase tracking-[0.26em] text-cream/35">{column.title}</p>
                {column.links.map((link) => (
                  <a key={link.label} href={link.href} className="footer-link">
                    {link.label}
                  </a>
                ))}
              </nav>
            ))}
          </div>

          <div className="flex flex-col gap-8 md:col-span-3">
            <nav aria-label="Navigate" className="flex flex-col gap-3.5">
              <p className="text-[9.5px] uppercase tracking-[0.26em] text-cream/35">Navigate</p>
              {navLinks.slice(0, 4).map((link) => (
                <a key={link.href} href={link.href} className="footer-link">
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-col gap-3.5">
              <p className="text-[9.5px] uppercase tracking-[0.26em] text-cream/35">Elsewhere</p>
              <div className="flex items-center gap-2.5">
                {site.socials.linkedin ? (
                  <a
                    href={site.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Creativa Labs on LinkedIn"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/15 text-cream/60 transition-colors hover:border-cream/50 hover:text-cream"
                  >
                    <Linkedin size={15} strokeWidth={1.6} />
                  </a>
                ) : null}
                {site.socials.github ? (
                  <a
                    href={site.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Creativa Labs on GitHub"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/15 text-cream/60 transition-colors hover:border-cream/50 hover:text-cream"
                  >
                    <Github size={15} strokeWidth={1.6} />
                  </a>
                ) : null}
                <a
                  href="/#book"
                  className="flex h-9 items-center gap-2 rounded-full border border-cream/15 px-3.5 text-[11px] text-cream/70 transition-colors hover:border-cream/50 hover:text-cream"
                >
                  Book a call
                  <ArrowUpRight size={12} strokeWidth={1.8} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line-dark py-7 text-[11px] sm:flex-row sm:items-center sm:justify-between">
          <p className="legal-copy">© 2026 Creativa Labs. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="/privacy" className="legal-copy transition-colors hover:text-cream">
              Privacy Policy
            </a>
            <a href="/terms" className="legal-copy transition-colors hover:text-cream">
              Terms of Service
            </a>
            <span className="legal-copy hidden sm:inline">Engineering a more intelligent tomorrow.</span>
          </div>
        </div>

        <div aria-hidden className="flex justify-center overflow-hidden pb-8">
          <Image
            src="/brand/wordmark-white.png"
            alt=""
            width={534}
            height={164}
            className="h-16 w-auto opacity-[0.08] md:h-24"
          />
        </div>
      </div>
    </footer>
  );
}
