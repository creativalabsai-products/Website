import Image from "next/image";
import { about } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden py-24 md:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-0 h-full w-1/2 opacity-[0.45] [mask-image:linear-gradient(90deg,transparent,black)]">
          <Image src="/brand/texture-paper.jpg" alt="" fill sizes="50vw" className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-cream via-cream/85 to-cream" />
      </div>

      <div className="container-x relative z-10">
        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <SectionHeading
              eyebrow={about.eyebrow}
              title={
                <>
                  {about.title}
                  <br />
                  <span className="serif-accent text-wine">{about.titleAccent}</span>
                </>
              }
            />

            <div className="mt-12 hidden md:block">
              {about.markers.map((marker, index) => (
                <Reveal key={marker.label} delay={0.05 * index}>
                  <div className="flex items-center justify-between border-t border-line/90 py-4">
                    <span className="text-[10px] uppercase tracking-[0.24em] text-muted">{marker.label}</span>
                    <span className="font-display text-[13px] text-ink/80">{marker.value}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="md:col-span-7">
            <Reveal>
              <p className="max-w-xl text-lg leading-[1.65] text-ink/85 md:text-[1.32rem] md:leading-[1.55]">
                {about.paragraphs[0]}
              </p>
            </Reveal>

            <div className="mt-6 flex max-w-xl flex-col gap-4 text-[14.5px] leading-relaxed text-muted">
              {about.paragraphs.slice(1).map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 24)} delay={0.06 * (index + 1)}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.14}>
              <figure className="group relative mt-10 overflow-hidden rounded-[1.75rem] bg-wine p-8 text-cream md:p-11">
                <Image
                  src="/brand/texture-silk.jpg"
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 700px"
                  className="object-cover opacity-40 transition-transform duration-[1.6s] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(66,10,17,0.88),rgba(91,15,24,0.55))]" />
                <div className="relative z-10">
                  <span className="eyebrow text-cream/50">
                    <span className="eyebrow-dot bg-cream/60" />
                    Our conviction
                  </span>
                  <blockquote className="mt-7 max-w-lg font-serif text-[1.6rem] italic leading-[1.4] text-cream md:text-[1.95rem]">
                    “{about.highlight}”
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-cream/50">
                    <Image src="/brand/mark-white.png" alt="" width={602} height={634} className="h-4 w-auto opacity-70" />
                    Creativa Labs
                  </figcaption>
                </div>
                <div aria-hidden className="absolute -right-16 -top-16 h-52 w-52 rounded-full border border-cream/10" />
                <div aria-hidden className="absolute -bottom-24 right-6 h-64 w-64 rounded-full border border-cream/[0.07]" />
              </figure>
            </Reveal>

            <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 md:hidden">
              {about.markers.map((marker) => (
                <div key={marker.label} className="border-t border-line/90 pt-3">
                  <span className="text-[9.5px] uppercase tracking-[0.22em] text-muted">{marker.label}</span>
                  <p className="mt-1 font-display text-[13px] text-ink/80">{marker.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
