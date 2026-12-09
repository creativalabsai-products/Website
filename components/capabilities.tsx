import { capabilities } from "@/lib/content";
import { ArrowUpRight, getIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function Capabilities() {
  return (
    <section id="capabilities" className="relative scroll-mt-24 bg-cream-soft py-24 md:py-32">
      <div className="container-x">
        <div className="grid items-end gap-10 md:grid-cols-12">
          <SectionHeading
            className="md:col-span-7"
            eyebrow={capabilities.eyebrow}
            title={
              <>
                {capabilities.title}
                <br />
                <span className="serif-accent text-wine">{capabilities.titleAccent}</span>
              </>
            }
          />
          <Reveal delay={0.1} className="md:col-span-5">
            <div className="max-w-sm space-y-3 text-[14.5px] leading-relaxed text-muted md:ml-auto">
              {capabilities.intro.map((paragraph) => (
                <p key={paragraph.slice(0, 20)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.items.map((item, index) => {
            const Icon = getIcon(item.icon);
            return (
              <Reveal key={item.number} delay={(index % 3) * 0.06}>
                <article className="group relative flex h-full min-h-[20.5rem] flex-col justify-between overflow-hidden rounded-[1.6rem] border border-line bg-white p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-wine hover:bg-wine hover:shadow-[0_34px_80px_-36px_rgba(91,15,24,0.55)]">
                  <div aria-hidden className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-cream/0 blur-2xl transition-colors duration-700 group-hover:bg-cream/10" />

                  <div>
                    <div className="flex items-start justify-between">
                      <span className="font-serif text-[2.1rem] italic leading-none text-wine transition-colors duration-500 group-hover:text-sand">
                        {item.number}
                      </span>
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-cream-soft text-wine transition-all duration-500 group-hover:border-cream/20 group-hover:bg-cream/10 group-hover:text-cream">
                        <Icon size={19} strokeWidth={1.6} />
                      </span>
                    </div>

                    <h3 className="mt-8 max-w-[16rem] text-[1.22rem] leading-snug text-ink transition-colors duration-500 group-hover:text-cream">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-muted transition-colors duration-500 group-hover:text-cream/65">
                      {item.body}
                    </p>
                  </div>

                  <div className="mt-8 flex items-end justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-line px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-muted transition-colors duration-500 group-hover:border-cream/20 group-hover:text-cream/55"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-ink/40 transition-all duration-500 group-hover:border-cream/30 group-hover:bg-cream group-hover:text-wine">
                      <ArrowUpRight size={15} strokeWidth={1.8} />
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
