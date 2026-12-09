import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/reveal";
import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "light",
  className,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
  children?: ReactNode;
}) {
  const dark = tone === "dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        align === "center" && "items-center text-center",
        align === "left" && "items-start",
        className,
      )}
    >
      <Reveal>
        <span className={cn("eyebrow", dark ? "text-cream/60" : "text-muted")}>
          <span className={cn("eyebrow-dot", dark && "bg-cream/70")} />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.06}>
        <h2
          className={cn(
            "max-w-4xl text-4xl leading-[1.02] sm:text-5xl lg:text-[3.6rem]",
            dark ? "text-cream" : "text-ink",
            align === "center" && "mx-auto",
          )}
        >
          {title}
        </h2>
      </Reveal>
      {intro ? (
        <Reveal delay={0.12}>
          <div
            className={cn(
              "flex max-w-2xl flex-col gap-3 text-[15px] leading-relaxed md:text-base",
              dark ? "text-cream/65" : "text-muted",
              align === "center" && "mx-auto",
            )}
          >
            {intro}
          </div>
        </Reveal>
      ) : null}
      {children}
    </div>
  );
}
