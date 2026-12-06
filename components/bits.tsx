import type { ReactNode } from "react";
import type { Confidence } from "@/lib/types";

export function PageTitle({ eyebrow, title, lede }: { eyebrow: string; title: string; lede: string }) {
  return (
    <header className="max-w-3xl">
      <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">{eyebrow}</p>
      <h1 className="mt-1 text-3xl font-semibold tracking-tight text-ink">{title}</h1>
      <p className="mt-3 text-base leading-relaxed text-muted">{lede}</p>
    </header>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-lg border border-line bg-card p-4 ${className}`}>{children}</section>;
}

export function ConfidenceMark({ value }: { value: Confidence }) {
  const label: Record<Confidence, string> = {
    verified: "Verified",
    inferred: "Inferred",
    user_stated: "Stated by Alex",
    unknown: "Unknown",
  };
  return (
    <span className="inline-flex rounded-full border border-line bg-paper px-2 py-0.5 text-xs text-muted">
      {label[value]}
    </span>
  );
}

export function Notice({ tone, children }: { tone: "ok" | "warn"; children: ReactNode }) {
  const styles =
    tone === "ok" ? "border-accent/30 bg-accent-soft text-accent" : "border-warn/30 bg-warn-soft text-warn";
  return <p className={`rounded-md border px-3 py-2 text-sm ${styles}`}>{children}</p>;
}
