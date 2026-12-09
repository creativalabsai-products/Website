"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks, sectionIds, site } from "@/lib/site";
import { Logo } from "@/components/ui/logo";
import { Magnetic } from "@/components/ui/magnetic";
import { useActiveSection, useScrolled } from "@/components/hooks";
import { cn } from "@/lib/cn";

export function Nav() {
  const pathname = usePathname();
  const home = pathname === "/";
  const active = useActiveSection(home ? sectionIds : []);
  const scrolled = useScrolled(24);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 pt-3 md:pt-5">
        <div className="container-x">
          <div
            className={cn(
              "flex h-[4.1rem] items-center justify-between gap-3 rounded-[1.35rem] border border-line/80 pl-4 pr-2 backdrop-blur-xl transition-all duration-500 md:h-[4.5rem] md:rounded-full md:pl-5 md:pr-2.5",
              scrolled
                ? "bg-cream/92 shadow-[0_16px_50px_-30px_rgba(20,16,14,0.5)]"
                : "bg-cream/70 shadow-[0_10px_40px_-32px_rgba(20,16,14,0.35)]",
            )}
          >
            <a href="/" className="shrink-0" aria-label="Creativa Labs — home">
              <Logo showTagline={false} />
            </a>

            <nav aria-label="Primary" className="hidden items-center lg:flex">
              {navLinks.map((link) => {
                const id = link.href.split("#")[1];
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className="nav-link"
                    data-active={home && active === id}
                    aria-current={home && active === id ? "location" : undefined}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <Magnetic strength={8} className="hidden sm:block">
                <a href="/#book" className="btn btn-wine !h-11 !px-5 text-[13px]">
                  Book a call
                  <ArrowUpRight size={15} strokeWidth={1.8} />
                </a>
              </Magnetic>
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white/70 text-ink transition-colors hover:bg-white lg:hidden"
                aria-label="Open menu"
                aria-expanded={open}
                aria-controls="mobile-menu"
              >
                <Menu size={18} strokeWidth={1.8} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[70] flex flex-col bg-cream lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="container-x flex h-[4.6rem] shrink-0 items-center justify-between pt-2">
              <a href="/" aria-label="Creativa Labs — home" onClick={() => setOpen(false)}>
                <Logo showTagline={false} />
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white/70"
                aria-label="Close menu"
              >
                <X size={18} strokeWidth={1.8} />
              </button>
            </div>

            <nav aria-label="Mobile" className="container-x mt-4 flex flex-1 flex-col overflow-y-auto">
              {navLinks.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between border-b border-line/80 py-5"
                >
                  <span className="font-display text-[1.9rem] leading-none text-ink transition-colors group-hover:text-wine">
                    {link.label}
                  </span>
                  <span className="text-[11px] tracking-[0.2em] text-muted">0{index + 1}</span>
                </a>
              ))}

              <div className="mt-8 flex flex-col gap-3 pb-10">
                <a href="/#book" onClick={() => setOpen(false)} className="btn btn-wine w-full">
                  Book a free consultation
                  <ArrowUpRight size={16} strokeWidth={1.8} />
                </a>
                <a href={`mailto:${site.email}`} className="btn btn-outline w-full">
                  {site.email}
                </a>
                <p className="mt-3 text-center text-[11px] uppercase tracking-[0.22em] text-muted">
                  {site.location}
                </p>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
