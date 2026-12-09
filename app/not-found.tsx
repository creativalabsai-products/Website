import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden pt-28">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="cloud left-[10%] top-[20%] h-80 w-80 opacity-70" />
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_20%,#fffdf9,transparent_70%)]" />
      </div>
      <div className="container-x relative z-10 py-20">
        <div className="flex flex-col items-start gap-6">
          <Image src="/brand/mark-burgundy.png" alt="" width={324} height={388} className="h-12 w-auto" />
          <p className="text-[11px] uppercase tracking-[0.28em] text-muted">Error 404</p>
          <h1 className="max-w-2xl text-[clamp(2.6rem,6vw,4.8rem)] leading-[1.02] text-ink">
            This page drifted <span className="serif-accent text-wine">out of orbit.</span>
          </h1>
          <p className="max-w-md text-[15px] leading-relaxed text-muted">
            The page you were looking for doesn&apos;t exist. Let&apos;s get you back to something intelligent.
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <a href="/" className="btn btn-wine">
              Back to home
              <ArrowUpRight size={16} strokeWidth={1.8} />
            </a>
            <a href={`mailto:${site.email}`} className="btn btn-outline">
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
