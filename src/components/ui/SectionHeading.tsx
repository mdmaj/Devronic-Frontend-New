import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 type-eyebrow",
        light ? "text-electric-300" : "text-accent",
      )}
    >
      <span aria-hidden className={cn("h-px w-8", light ? "bg-cyana-400" : "bg-gradient-to-r from-accent to-highlight")} />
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
          "mt-4",
          Heading === "h1" ? "type-h1" : "type-h2",
          light ? "text-white" : "text-strong",
        )}
      >
        {title}
      </Heading>
      {lead ? (
        <p className={cn("mt-5 type-lead", light ? "text-navy-100" : "text-ink/90", align === "center" && "mx-auto max-w-2xl")}>
          {lead}
        </p>
      ) : null}
    </div>
  );
}
