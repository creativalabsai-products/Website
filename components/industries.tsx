import { industries } from "@/lib/content";
import { ArrowUpRight, getIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function Industries() {
  return (
    <section id="industries" className="relative scroll-mt-24 overflow-hidden py-24 md:py-32">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <div className="md:sticky md:top-32">
              <SectionHeading
                eyebrow={industries.eyebrow}
                title={
                  <>
                    {industries.title}
                    <br />
                    <span className="serif-accent text-wine">{industries.titleAccent}</span>
                  </>
                }
              />
              <Reveal delay={0.12}>
                <p className="mt-6 max-w-sm text-[14.5px] leading-relaxed text-muted">{industries.intro}</p>
              </Reveal>
              <Reveal delay={0.18}>
                <div className="mt-8 flex items-center gap-3">
                  <span className="h-px w-10 bg-wine/40" />
                  <a
                    href="#contact"
                    className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-wine"
                  >
                    Discuss your sector
                    <ArrowUpRight
                      size={13}
                      strokeWidth={1.8}
                      className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {industries.items.map((item, index) => {
                const Icon = getIcon(item.icon);
                return (
                  <Reveal key={item.name} delay={(index % 2) * 0.05}>
                    <a
                      href="#contact"
                      className="group relative flex h-full min-h-[10.5rem] flex-col justify-between overflow-hidden rounded-[1.4rem] border border-line bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-wine hover:bg-wine hover:shadow-[0_26px_60px_-36px_rgba(91,15,24,0.6)]"
                    >
                      <div className="flex items-start justify-between">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cream text-wine transition-colors duration-500 group-hover:bg-cream/10 group-hover:text-cream">
                          <Icon size={18} strokeWidth={1.6} />
                        </span>
                        <span className="text-[10px] tracking-[0.22em] text-ink/25 transition-colors duration-500 group-hover:text-cream/40">
                          0{index + 1}
                        </span>
                      </div>
                      <div className="flex items-end justify-between gap-3 pr-1">
                        <h3 className="max-w-[13rem] text-[14px] font-medium leading-snug text-ink transition-colors duration-500 group-hover:text-cream md:text-[15px]">
                          {item.name}
                        </h3>
                        <ArrowUpRight
                          size={16}
                          strokeWidth={1.7}
                          className="shrink-0 text-ink/25 transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sand"
                        />
                      </div>
                    </a>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.1}>
              <div className="mt-8 flex items-start gap-4 rounded-[1.4rem] border border-wine/15 bg-[color-mix(in_srgb,var(--color-wine)_4%,#fff)] p-6">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-wine" />
                <p className="font-serif text-[1.05rem] italic leading-relaxed text-ink/75 md:text-[1.15rem]">
                  {industries.statement}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
