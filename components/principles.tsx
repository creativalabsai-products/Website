import { principles } from "@/lib/content";
import { getIcon, ArrowUpRight } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function Principles() {
  return (
    <section id="principles" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="container-x">
        <div className="grid items-end gap-10 md:grid-cols-12">
          <SectionHeading
            className="md:col-span-7"
            eyebrow={principles.eyebrow}
            title={
              <>
                {principles.title}
                <br />
                <span className="serif-accent text-wine">{principles.titleAccent}</span>
              </>
            }
          />
          <Reveal delay={0.1} className="md:col-span-5">
            <p className="max-w-sm text-[15px] leading-relaxed text-muted md:ml-auto">{principles.intro}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 md:mt-16 md:grid-cols-2">
          {principles.items.map((item, index) => {
            const Icon = getIcon(item.icon);
            return (
              <Reveal key={item.title} delay={index * 0.06}>
                <article className="group relative h-full overflow-hidden rounded-[1.6rem] border border-line bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_70px_-40px_rgba(20,16,14,0.4)] md:p-9">
                  <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-wine transition-transform duration-700 group-hover:scale-x-100" />
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-cream text-wine transition-colors duration-500 group-hover:bg-wine group-hover:text-cream">
                      <Icon size={20} strokeWidth={1.6} />
                    </span>
                    <span className="text-[11px] tracking-[0.24em] text-ink/30">0{index + 1}</span>
                  </div>
                  <h3 className="mt-9 text-[1.3rem] leading-snug text-ink md:text-[1.4rem]">{item.title}</h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{item.body}</p>
                  <span className="mt-8 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-ink/35 transition-colors duration-500 group-hover:text-wine">
                    Principle
                    <ArrowUpRight size={13} strokeWidth={1.8} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
