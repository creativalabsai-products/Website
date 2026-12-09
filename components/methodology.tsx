"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { methodology } from "@/lib/content";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";

export function Methodology() {
  const [active, setActive] = useState(0);
  const refs = useRef<Array<HTMLDivElement | null>>([]);
  const reduce = useReducedMotion();

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.46;
      let next = 0;
      refs.current.forEach((node, index) => {
        if (!node) return;
        const rect = node.getBoundingClientRect();
        if (rect.top <= line) next = index;
      });
      setActive(next);
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const step = methodology.steps[active];

  return (
    <section id="method" className="relative scroll-mt-24 overflow-hidden bg-wine text-cream">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 top-0 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(248,241,231,0.12),transparent_65%)]" />
        <div className="absolute -left-32 bottom-0 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(11,11,11,0.5),transparent_65%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,11,11,0.28),transparent_30%,rgba(11,11,11,0.35))]" />
        {[18, 42, 67, 84].map((left) => (
          <span key={left} className="absolute inset-y-0 w-px bg-cream/[0.045]" style={{ left: `${left}%` }} />
        ))}
      </div>

      <div className="container-x relative z-10 py-24 md:py-32">
        <SectionHeading
          tone="dark"
          eyebrow={methodology.eyebrow}
          title={
            <>
              {methodology.title}
              <br />
              <span className="serif-accent text-sand">{methodology.titleAccent}</span>
            </>
          }
          intro={<p className="max-w-lg text-cream/60">{methodology.intro}</p>}
        />

        <div className="mt-16 grid gap-14 md:mt-20 md:grid-cols-12 md:gap-12">
          <div className="hidden md:col-span-4 md:block">
            <div className="sticky top-32">
              <div className="flex items-baseline gap-4">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={step.number}
                    initial={reduce ? false : { opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -22 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="font-serif text-[7rem] italic leading-none text-cream/90"
                  >
                    {step.number}
                  </motion.span>
                </AnimatePresence>
                <span className="text-[10px] uppercase tracking-[0.26em] text-cream/40">of 05</span>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={`${step.phase}-label`}
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reduce ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="mt-4 text-[11px] uppercase tracking-[0.3em] text-sand/80"
                >
                  {step.phase}
                </motion.p>
              </AnimatePresence>

              <div className="mt-10 flex flex-col gap-2">
                {methodology.steps.map((item, index) => (
                  <button
                    key={item.number}
                    type="button"
                    onClick={() => {
                      refs.current[index]?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
                      setActive(index);
                    }}
                    className="group flex items-center gap-3 py-1 text-left"
                    aria-label={`Go to step ${item.number}: ${item.title}`}
                  >
                    <span
                      className={cn(
                        "h-px transition-all duration-500",
                        index === active ? "w-10 bg-sand" : "w-5 bg-cream/20 group-hover:w-8 group-hover:bg-cream/40",
                      )}
                    />
                    <span
                      className={cn(
                        "text-[11px] uppercase tracking-[0.18em] transition-colors duration-500",
                        index === active ? "text-cream" : "text-cream/35 group-hover:text-cream/70",
                      )}
                    >
                      {item.phase}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-10 h-px w-full bg-cream/15">
                <motion.div
                  className="h-px bg-sand"
                  animate={{ width: `${((active + 1) / methodology.steps.length) * 100}%` }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
              <p className="mt-4 text-[10px] uppercase tracking-[0.22em] text-cream/30">
                {String(active + 1).padStart(2, "0")} — {String(methodology.steps.length).padStart(2, "0")} · Delivery
                lifecycle
              </p>
            </div>
          </div>

          <div className="md:col-span-8">
            {methodology.steps.map((item, index) => (
              <div
                key={item.number}
                ref={(node) => {
                  refs.current[index] = node;
                }}
                className={cn(
                  "relative border-t border-cream/15 py-9 transition-opacity duration-700 md:py-12",
                  index === active ? "opacity-100" : "opacity-45",
                )}
              >
                <div className="flex items-start gap-5 md:gap-8">
                  <span
                    className={cn(
                      "mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-[11px] transition-colors duration-500 md:h-12 md:w-12",
                      index === active
                        ? "border-transparent bg-cream text-wine"
                        : "border-cream/25 text-cream/60",
                    )}
                  >
                    {item.number}
                  </span>
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.26em] text-sand/70 md:hidden">
                      {item.phase}
                    </span>
                    <h3 className="mt-1 text-[1.45rem] leading-snug text-cream md:mt-0 md:text-[1.8rem]">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-cream/60 md:text-[15px]">
                      {item.body}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            <div className="border-t border-cream/15" />
          </div>
        </div>
      </div>
    </section>
  );
}
