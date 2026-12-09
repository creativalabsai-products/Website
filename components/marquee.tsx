import { Sparkles } from "lucide-react";

const phrases = [
  "Engineering Intelligence",
  "Accelerating Possibilities",
  "Bespoke AI Systems",
  "Built for Impact",
];

function Track({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div className="marquee-track" aria-hidden={ariaHidden || undefined}>
      {phrases.map((phrase, index) => (
        <span key={`${phrase}-${index}`} className="flex items-center gap-14">
          <span
            className={
              index % 2 === 0
                ? "font-display text-[clamp(1.7rem,3.4vw,3.1rem)] font-medium uppercase tracking-[-0.03em] text-cream"
                : "serif-accent text-[clamp(1.9rem,3.6vw,3.3rem)] text-sand"
            }
          >
            {phrase}
          </span>
          <Sparkles size={18} className="shrink-0 text-wine-bright" strokeWidth={1.4} />
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <section aria-label="Creativa Labs statement" className="relative overflow-hidden bg-ink py-6 md:py-7">
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink to-transparent" aria-hidden />
      <div className="marquee">
        <Track />
        <Track ariaHidden />
      </div>
    </section>
  );
}
