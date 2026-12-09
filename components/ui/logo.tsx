import Image from "next/image";
import { cn } from "@/lib/cn";

const assets = {
  dark: { mark: "/brand/mark-black.png", wordmark: "/brand/wordmark-black.png", logo: "/brand/logo-black.png" },
  light: { mark: "/brand/mark-white.png", wordmark: "/brand/wordmark-white.png", logo: "/brand/logo-white.png" },
  wine: { mark: "/brand/mark-burgundy.png", wordmark: "/brand/wordmark-burgundy.png", logo: "/brand/logo-burgundy.png" },
};

type Tone = keyof typeof assets;

export function Logo({
  tone = "dark",
  className,
  showTagline = true,
}: {
  tone?: Tone;
  className?: string;
  showTagline?: boolean;
}) {
  const a = assets[tone];
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image
        src={a.mark}
        alt=""
        width={324}
        height={388}
        className="h-9 w-auto md:h-10"
        aria-hidden
        priority
      />
      <span className="flex flex-col">
        <Image
          src={a.wordmark}
          alt="Creativa Labs"
          width={536}
          height={165}
          className="h-[19px] w-auto md:h-[21px]"
          priority
        />
        {showTagline ? (
          <span
            className={cn(
              "mt-[5px] text-[8px] font-medium uppercase tracking-[0.42em] md:text-[8.5px]",
              tone === "light" ? "text-cream/55" : tone === "wine" ? "text-wine/70" : "text-ink/50",
            )}
          >
            AI-first engineering
          </span>
        ) : null}
      </span>
    </span>
  );
}

export function LogoStacked({ tone = "dark", className }: { tone?: Tone; className?: string }) {
  return (
    <Image
      src={assets[tone].logo}
      alt="Creativa Labs"
      width={572}
      height={456}
      className={cn("h-auto w-auto", className)}
    />
  );
}
