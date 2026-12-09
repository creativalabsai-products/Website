import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";

export type LegalSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  after?: ReactNode;
};

export function LegalPage({
  label,
  title,
  updated,
  intro,
  sections,
}: {
  label: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <article className="relative overflow-hidden pb-28 pt-32 md:pt-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[26rem] bg-[radial-gradient(70%_100%_at_50%_0%,#fffdf9,rgba(255,253,249,0))]"
      />
      <div className="container-x relative">
        <div className="max-w-3xl">
          <Reveal>
            <span className="eyebrow text-muted">
              <span className="eyebrow-dot" />
              {label}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-5 text-[clamp(2.6rem,5.4vw,4.4rem)] leading-[1.02] tracking-[-0.04em] text-ink">
              {title}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-sm text-muted">{updated}</p>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-6 text-[15px] leading-relaxed text-ink/75">{intro}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-12 md:grid-cols-12">
          <aside className="hidden md:col-span-3 md:block">
            <nav aria-label="On this page" className="sticky top-32 border-t border-line pt-5">
              <p className="text-[9.5px] uppercase tracking-[0.26em] text-muted">On this page</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {sections.map((section) => (
                  <li key={section.title}>
                    <a
                      href={`#${section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                      className="text-[12.5px] leading-snug text-muted transition-colors hover:text-wine"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="md:col-span-9">
            <div className="border-t border-line">
              {sections.map((section, index) => (
                <section
                  key={section.title}
                  id={section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                  className="scroll-mt-32 border-b border-line py-9"
                >
                  <div className="flex gap-5">
                    <span className="mt-1 w-6 shrink-0 font-serif text-[12px] italic text-wine/50">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="max-w-2xl">
                      <h2 className="text-[1.25rem] leading-snug text-ink md:text-[1.4rem]">{section.title}</h2>
                      <div className="mt-3 space-y-3 text-[14px] leading-relaxed text-muted">
                        {section.paragraphs?.map((paragraph) => (
                          <p key={paragraph.slice(0, 26)}>{paragraph}</p>
                        ))}
                        {section.bullets ? (
                          <ul className="flex flex-col gap-2">
                            {section.bullets.map((bullet) => (
                              <li key={bullet.slice(0, 24)} className="flex gap-3">
                                <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-wine/60" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                        {section.after}
                      </div>
                    </div>
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
