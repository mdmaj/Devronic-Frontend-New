import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  GraduationCap,
  HeartPulse,
  Rocket,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { industries } from "@/data/industries";
import { cn } from "@/lib/utils";

const SECTOR_ICONS: Record<string, LucideIcon> = {
  edtech: GraduationCap,
  healthcare: HeartPulse,
  ecommerce: ShoppingBag,
  startups: Rocket,
};

/** An editorial bento of image-led industry cards. */
export default function IndustriesShowcase() {
  return (
    <ul className="mt-9 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-12 lg:grid-cols-12 lg:gap-6">
      {industries.map((industry, index) => {
        const Icon = SECTOR_ICONS[industry.slug] ?? Rocket;
        const isWide = index === 0 || index === industries.length - 1;

        return (
          <li
            key={industry.slug}
            className={cn(
              "min-w-0",
              isWide ? "lg:col-span-7" : "lg:col-span-5",
            )}
          >
            <Reveal className="h-full" delay={Math.min(index * 0.08, 0.24)}>
              <Link
                href={industry.href}
                className={cn(
                  "group relative flex min-h-[22rem] h-full flex-col justify-between overflow-hidden rounded-[1.75rem] border border-white/10 bg-navy-950 p-5 shadow-lg transition-all duration-500 hover:-translate-y-1.5 hover:border-cyana-300/50 hover:shadow-2xl focus-visible:-translate-y-1.5 sm:min-h-[27rem] sm:p-7",
                  "before:pointer-events-none before:absolute before:inset-0 before:z-[1] before:bg-gradient-to-br before:from-accent/20 before:via-transparent before:to-cyana-500/10 before:opacity-0 before:transition-opacity before:duration-500 hover:before:opacity-100",
                )}
              >
                <Image
                  src={industry.image.src}
                  alt={industry.image.alt}
                  fill
                  sizes={
                    isWide
                      ? "(min-width: 1024px) 58vw, (min-width: 640px) 50vw, 100vw"
                      : "(min-width: 1024px) 42vw, (min-width: 640px) 50vw, 100vw"
                  }
                  style={{ objectPosition: industry.image.position ?? "50% 50%" }}
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.07]"
                />
                <span
                  aria-hidden
                  className="absolute inset-0 z-[1] bg-gradient-to-b from-navy-950/45 via-navy-950/5 to-navy-950/95"
                />
                <span
                  aria-hidden
                  className="absolute -right-14 -top-20 z-[1] h-56 w-56 rounded-full border border-white/15 transition-transform duration-700 group-hover:scale-125 sm:h-72 sm:w-72"
                />

                <div className="relative z-[2] flex items-start justify-between gap-4">
                  <span className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-navy-950/40 px-3.5 py-2 type-meta font-semibold text-white backdrop-blur-md">
                    <Icon aria-hidden className="h-4 w-4 text-cyana-300" />
                    {industry.tagline}
                  </span>
                  <span
                    aria-hidden
                    className="font-display text-5xl font-semibold leading-none tracking-[-0.06em] text-white/55 transition-colors duration-300 group-hover:text-white sm:text-6xl"
                  >
                    {industry.index}
                  </span>
                </div>

                <div className="relative z-[2] mt-12 flex items-end justify-between gap-4 sm:mt-16">
                  <div className="max-w-xl">
                    <p className="mb-2 type-eyebrow text-cyana-300">Built around your world</p>
                    <h3 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-white">
                      {industry.name}
                    </h3>
                    <p className="mt-3 max-w-lg line-clamp-2 type-small leading-relaxed text-white/80 sm:mt-4 sm:text-base">
                      {industry.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {industry.solutions.slice(0, isWide ? 3 : 2).map((solution) => (
                        <span
                          key={solution}
                          className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 type-meta text-white/90 backdrop-blur-sm"
                        >
                          {solution}
                        </span>
                      ))}
                    </div>
                  </div>

                  <span
                    aria-hidden
                    className="mb-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:border-cyana-300 group-hover:bg-cyana-300 group-hover:text-navy-950 sm:h-14 sm:w-14"
                  >
                    <ArrowUpRight className="h-5 w-5 sm:h-6 sm:w-6" />
                  </span>
                </div>
              </Link>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
