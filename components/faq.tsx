"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { faq } from "@/lib/content";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative scroll-mt-24 bg-cream py-24 md:py-32">
      <div className="container-x grid gap-12 md:grid-cols-12 md:gap-14">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-32">
            <SectionHeading
              eyebrow={faq.eyebrow}
              title={
                <>
                  {faq.title}
                  <br />
                  <span className="serif-accent text-wine">{faq.titleAccent}</span>
                </>
              }
            />
            <Reveal delay={0.12}>
              <div className="mt-8 max-w-xs rounded-2xl border border-line bg-white/70 p-5">
                <p className="text-[13px] leading-relaxed text-muted">
                  Something else on your mind?{" "}
                  <a href="#contact" className="font-medium text-wine underline decoration-wine/30 underline-offset-4 hover:decoration-wine">
                    Start a conversation
                  </a>
                  .
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="md:col-span-7">
          <div className="border-t border-line">
            {faq.items.map((item, index) => {
              const isOpen = open === index;
              return (
                <div key={item.q} className="border-b border-line">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      id={`faq-trigger-${index}`}
                      className="group flex w-full items-start justify-between gap-6 py-6 text-left"
                    >
                      <span className="flex items-start gap-5">
                        <span className="mt-0.5 w-6 shrink-0 text-[10px] tracking-[0.16em] text-wine/50">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "text-[15.5px] leading-snug transition-colors duration-300 md:text-[1.05rem]",
                            isOpen ? "text-wine" : "text-ink group-hover:text-wine/80",
                          )}
                        >
                          {item.q}
                        </span>
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-400",
                          isOpen
                            ? "border-wine bg-wine text-cream"
                            : "border-line bg-white text-ink/50 group-hover:border-wine/40",
                        )}
                      >
                        {isOpen ? <Minus size={13} strokeWidth={2} /> : <Plus size={13} strokeWidth={2} />}
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        key="content"
                        id={`faq-panel-${index}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-xl pb-7 pl-11 text-[13.5px] leading-relaxed text-muted md:text-sm">
                          {item.a}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
