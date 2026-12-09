import { why } from "@/lib/content";
import { Plus } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function WhyCreativa() {
  return (
    <section id="why" className="relative scroll-mt-24 bg-cream-soft py-24 md:py-32">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <div className="md:sticky md:top-32">
              <SectionHeading
                eyebrow={why.eyebrow}
                title={
                  <>
                    {why.title}
                    <br />
                    <span className="serif-accent text-wine">{why.titleAccent}</span>
                  </>
                }
              />
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-sm text-[14.5px] leading-relaxed text-muted">
                  Six commitments shape how we think, how we build and how we measure success.
                </p>
              </Reveal>
              <Reveal delay={0.16}>
                <div className="mt-10 hidden items-center gap-4 md:flex">
                  <span className="font-serif text-[3.4rem] italic leading-none text-wine/25">06</span>
                  <span className="text-[10px] uppercase leading-relaxed tracking-[0.24em] text-muted">
                    Commitments
                    <br />
                    to every engagement
                  </span>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="md:col-span-7">
            {why.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.04}>
                <article className="group relative border-t border-line py-7 transition-colors duration-500 last:border-b md:py-8">
                  <span className="absolute left-0 top-0 h-px w-0 bg-wine transition-all duration-700 group-hover:w-full" />
                  <div className="flex items-start gap-5 md:gap-8">
                    <span className="mt-1 w-7 shrink-0 font-serif text-sm italic text-wine/60">0{index + 1}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="text-[1.3rem] leading-snug text-ink transition-colors duration-500 group-hover:text-wine md:text-[1.5rem]">
                          {item.title}
                        </h3>
                        <Plus
                          size={16}
                          strokeWidth={1.5}
                          className="shrink-0 text-ink/25 transition-all duration-500 group-hover:rotate-45 group-hover:text-wine"
                        />
                      </div>
                      <p className="mt-2.5 max-w-xl text-[13.5px] leading-relaxed text-muted transition-colors duration-500 group-hover:text-ink/70 md:text-sm">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
