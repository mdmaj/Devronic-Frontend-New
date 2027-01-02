import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Retained Devronic logo artwork — public/images/Devronic_logo.png,
 * served through next/image. The mark itself is never redrawn; in the dark
 * theme it renders as a white silhouette so the palette stays monochrome.
 */
export default function LogoMark({
  className,
  alt = "Devronic logo",
  monochromeOnDark = true,
}: {
  className?: string;
  alt?: string;
  monochromeOnDark?: boolean;
}) {
  return (
    <Image
      src="/images/Devronic_logo.png"
      alt={alt}
      width={172}
      height={183}
      priority
      className={cn(
        "h-10 w-auto shrink-0",
        monochromeOnDark && "dark:brightness-0 dark:invert",
        className,
      )}
    />
  );
}

export function LogoLockup({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      {/* The adjacent wordmark already names the company, so the mark is decorative here. */}
      {light ? (
        <span className="flex items-center justify-center rounded-xl bg-white p-1 dark:bg-white/10">
          <LogoMark className="h-9" alt="" />
        </span>
      ) : (
        <LogoMark alt="" />
      )}
      <span className="leading-none">
        <span className={cn("block font-display text-xl font-semibold tracking-[-0.02em]", light ? "text-white" : "text-strong")}>
          Devronic
        </span>
        <span className={cn("mt-1 block text-[0.65rem] font-semibold uppercase tracking-[0.18em]", light ? "text-navy-200" : "text-muted")}>
          Technologies
        </span>
      </span>
    </span>
  );
}
