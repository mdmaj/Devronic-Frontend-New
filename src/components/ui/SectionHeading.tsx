import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em]",
        light ? "text-electric-300" : "text-royal-600",
      )}
    >
      <span aria-hidden className={cn("h-px w-8", light ? "bg-cyana-400" : "bg-gradient-to-r from-royal-600 to-cyana-500")} />
      {children}
    </span>
  );
}

export default function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  light = false,
  as: Heading = "h2",
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  align?: "left" | "center";
  light?: boolean;
  /** Heading level — use "h1" when this is the page's primary heading. */
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center [&>span]:justify-center")}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <Heading
        className={cn(
          "mt-4 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl",
          light ? "text-white" : "text-navy-800",
        )}
      >
        {title}
      </Heading>
      {lead ? (
        <p className={cn("mt-5 text-lg leading-relaxed", light ? "text-navy-100" : "text-ink/90", align === "center" && "mx-auto max-w-2xl")}>
          {lead}
        </p>
      ) : null}
    </div>
  );
}
