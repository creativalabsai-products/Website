"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { hero } from "@/lib/content";
import { HeroScene } from "@/components/hero-scene";
import { Magnetic } from "@/components/ui/magnetic";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden pt-20 md:pt-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-0">
        <div className="absolute inset-0 bg-[radial-gradient(90%_60%_at_50%_10%,#fffdf9_0%,rgba(255,253,249,0)_60%)]" />
        <div className="cloud left-[-12%] top-[18%] h-[26rem] w-[26rem] opacity-80" />
        <div className="cloud right-[-14%] top-[30%] h-[30rem] w-[30rem] opacity-70 [animation-delay:-8s]" />
        <div className="cloud left-[26%] top-[52%] h-[24rem] w-[24rem] opacity-60 [animation-delay:-15s]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-cream" />
      </div>

      <div className="container-x relative z-10">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="flex justify-center"
        >
          <span className="eyebrow rounded-full border border-line/90 bg-white/55 px-3 py-2 text-[9.5px] tracking-[0.16em] text-muted backdrop-blur sm:px-4 sm:text-[11px] sm:tracking-[0.26em]">
            <span className="eyebrow-dot" />
            {hero.eyebrow}
          </span>
        </motion.div>

        <h1 className="relative z-20 mx-auto mt-6 max-w-[1120px] text-center text-[clamp(2.6rem,6.2vw,6rem)] font-medium leading-[0.98] tracking-[-0.045em] text-ink">
          <motion.span
            className="block"
            initial={reduce ? false : { opacity: 0, y: 46 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.1, ease }}
          >
            {hero.titleTop}
          </motion.span>
          <motion.span
            className="block pt-1"
            initial={reduce ? false : { opacity: 0, y: 46 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.24, ease }}
          >
            {hero.titleBottom} <span className="serif-accent text-wine">{hero.titleAccent}</span>
          </motion.span>
        </h1>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={reduce ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.35, ease }}
          className="pointer-events-none relative -mt-4 h-[230px] w-full sm:h-[clamp(280px,min(34vw,40vh),460px)] md:-mt-10"
        >
          <div aria-hidden className="absolute inset-x-[16%] top-[16%] bottom-[10%] rounded-full orb-glow" />
          <HeroScene className="relative h-full w-full" />
          <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-ink/35 lg:flex">
            <span className="h-px w-8 bg-ink/20" />
            Interactive intelligence core
            <span className="h-px w-8 bg-ink/20" />
          </div>
        </motion.div>

        <div className="relative grid grid-cols-1 items-start gap-6 pb-8 md:grid-cols-12 md:gap-8">
          <motion.div
            className="md:col-span-5"
            initial={reduce ? false : { opacity: 0, y: 26 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease }}
          >
            <div className="max-w-md">
              <p className="text-[15px] leading-relaxed text-ink/80">{hero.lead}</p>
              <p className="mt-4 text-[13.5px] leading-relaxed text-muted">{hero.support}</p>
            </div>
          </motion.div>

          <motion.div
            className="md:col-span-7 md:justify-self-end"
            initial={reduce ? false : { opacity: 0, y: 26 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.62, ease }}
          >
            <div className="flex flex-wrap items-center gap-3 md:justify-end">
              <Magnetic strength={10}>
                <a href="#book" className="btn btn-wine">
                  {hero.primaryCta.label}
                  <ArrowUpRight size={16} strokeWidth={1.8} />
                </a>
              </Magnetic>
              <a href={hero.secondaryCta.href} className="btn btn-outline">
                {hero.secondaryCta.label}
                <ArrowUpRight size={16} strokeWidth={1.8} />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-line/90 pb-8 pt-6 sm:flex-row sm:items-center">
          <p className="flex items-center gap-3 text-[13px] text-muted">
            <span className="inline-block h-1 w-1 rounded-full bg-wine" />
            <span className="serif-accent text-[15px] text-ink/75">{hero.tagline}</span>
          </p>
          <a
            href="#principles"
            className="group inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.26em] text-ink/45 transition-colors hover:text-ink"
          >
            Scroll to explore
            <span className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-line">
              <ArrowDown
                size={13}
                className="transition-transform duration-500 group-hover:translate-y-4"
                strokeWidth={1.8}
              />
              <ArrowDown
                size={13}
                className="absolute -translate-y-4 transition-transform duration-500 group-hover:translate-y-0"
                strokeWidth={1.8}
              />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
