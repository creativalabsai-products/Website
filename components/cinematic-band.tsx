"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { cinematic } from "@/lib/content";
import { Sparkles } from "lucide-react";

const streaks = [
  { left: "12%", delay: "0s", height: "34%", opacity: 0.5 },
  { left: "34%", delay: "-3.4s", height: "52%", opacity: 0.35 },
  { left: "58%", delay: "-6.2s", height: "42%", opacity: 0.45 },
  { left: "76%", delay: "-1.8s", height: "60%", opacity: 0.25 },
  { left: "90%", delay: "-7.5s", height: "30%", opacity: 0.4 },
];

export function CinematicBand() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const glowY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-black text-cream">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Image
          src="/brand/texture-marble.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-35 [mask-image:linear-gradient(90deg,transparent,black_55%,black)]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#0b0b0b_0%,rgba(11,11,11,0.92)_38%,rgba(11,11,11,0.4)_100%)]" />
        <motion.div
          style={reduce ? undefined : { y: glowY }}
          className="absolute -bottom-[30%] left-[-10%] h-[46rem] w-[46rem] rounded-full bg-[radial-gradient(circle,rgba(91,15,24,0.65)_0%,rgba(91,15,24,0.18)_45%,transparent_70%)] blur-2xl"
        />
        {streaks.map((streak) => (
          <span
            key={streak.left}
            className="streak absolute top-0 w-px bg-gradient-to-b from-transparent via-cream/50 to-transparent"
            style={{ left: streak.left, height: streak.height, animationDelay: streak.delay, opacity: streak.opacity }}
          />
        ))}
        <Image
          src="/brand/mark-white.png"
          alt=""
          width={602}
          height={634}
          className="absolute -right-24 top-1/2 w-[26rem] -translate-y-1/2 opacity-[0.05] md:-right-10 md:w-[34rem]"
        />
      </div>

      <div className="container-x relative z-10 flex min-h-[38rem] flex-col justify-between py-24 md:min-h-[46rem] md:py-28">
        <div className="flex items-center justify-between">
          <span className="eyebrow text-cream/50">
            <span className="eyebrow-dot bg-cream/60" />
            {cinematic.eyebrow}
          </span>
          <span className="hidden text-[10px] uppercase tracking-[0.26em] text-cream/30 sm:block">
            Creativa Labs · Manifesto
          </span>
        </div>

        <motion.div style={reduce ? undefined : { y }} className="mt-20 max-w-5xl md:mt-28">
          <h2 className="text-[clamp(2.5rem,5.6vw,5.2rem)] font-medium leading-[0.99] tracking-[-0.04em] text-cream">
            {cinematic.lineOne}
            <br />
            <span className="serif-accent text-sand">{cinematic.lineTwo}</span>
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-12">
            <p className="max-w-xl text-[15px] leading-relaxed text-cream/60 md:col-span-7 md:col-start-6">
              {cinematic.body}
            </p>
          </div>
        </motion.div>

        <div className="mt-20 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line-dark pt-6">
          {cinematic.ticks.map((tick, index) => (
            <span key={tick} className="flex items-center gap-8">
              {index > 0 ? <Sparkles size={12} className="text-sand/60" strokeWidth={1.5} /> : null}
              <span className="text-[10.5px] uppercase tracking-[0.24em] text-cream/55">{tick}</span>
            </span>
          ))}
          <span className="ml-auto hidden text-[10px] uppercase tracking-[0.26em] text-cream/25 md:block">
            Built on intelligence, delivered with discipline
          </span>
        </div>
      </div>
    </section>
  );
}
