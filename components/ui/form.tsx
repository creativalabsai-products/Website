import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Field({
  label,
  htmlFor,
  error,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col", className)}>
      <label className="field-label" htmlFor={htmlFor}>
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} role="alert" className="mt-1.5 text-[11.5px] font-medium text-wine">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function StatusBanner({
  message,
  tone = "error",
  children,
}: {
  message: string;
  tone?: "error" | "info";
  children?: ReactNode;
}) {
  return (
    <div
      role="alert"
      className={cn(
        "rounded-xl border px-4 py-3 text-[13px] leading-relaxed",
        tone === "error"
          ? "border-wine/25 bg-[color-mix(in_srgb,var(--color-wine)_6%,#fff)] text-wine"
          : "border-line bg-cream-soft text-muted",
      )}
    >
      {message}
      {children ? <div className="mt-2">{children}</div> : null}
    </div>
  );
}
