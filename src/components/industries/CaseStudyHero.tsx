import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  Info,
  PenTool,
  type LucideIcon,
} from "lucide-react";
import { Eyebrow } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import IndustryVisual from "@/components/home/IndustryVisual";
import { getIndustry } from "@/data/industries";
import type { IndustryCaseStudy, IndustryProof } from "@/types";
import { cn } from "@/lib/utils";

const PROOF_BADGE: Record<
  IndustryProof["kind"],
  { icon: LucideIcon; className: string }
> = {
  "verified-projects": {
    icon: BadgeCheck,
    className: "border-accent-line bg-accent-soft text-accent",
  },
  "design-work": {
    icon: PenTool,
    className: "border-line-strong bg-surface text-strong",
  },
  "capability-only": {
    icon: Info,
    className: "border-line-strong bg-surface text-ink",
  },
};

function HeroMedia({ study }: { study: IndustryCaseStudy }) {
  const homeIndustry = getIndustry(study.slug);

  // EdTech uses semantic tokens and adapts to either theme.
  if (study.slug === "edtech" && homeIndustry) {
    return (
      <div className="relative">
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-5 rounded-[2.5rem] bg-glow-stage opacity-80"
        />
        <div className="group relative">
          <IndustryVisual industry={homeIndustry} />
        </div>
      </div>
    );
  }

  // Healthcare's monitoring panel uses light-on-dark styling, so it always sits
  // on a permanent brand-gradient panel to keep contrast intact in both themes.
  if (study.slug === "healthcare" && homeIndustry) {
    return (
      <div className="group relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-navy-950 via-navy-900 to-royal-700 p-4 shadow-figure ring-1 ring-white/10 sm:p-5">
        <div
          aria-hidden
          className="dot-grid-on-dark pointer-events-none absolute inset-0 opacity-50"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-glow-hero-cyan"
        />
        <div className="relative">
          <IndustryVisual industry={homeIndustry} />
        </div>
      </div>
    );
  }

  if (!study.heroImage) return null;

  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-5 rounded-[2.5rem] bg-glow-stage opacity-70"
      />
      <div className="group relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-line bg-mist shadow-lg transition-all duration-500 hover:border-accent/40 hover:shadow-xl">
        <Image
          src={study.heroImage.src}
          alt={study.heroImage.alt}
          fill
          sizes="(min-width: 1024px) 480px, calc(100vw - 40px)"
          style={{ objectPosition: study.heroImage.position ?? "50% 50%" }}
          className="object-cover transition-transform duration-[900ms] ease-out will-change-transform group-hover:scale-[1.04]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/15 to-transparent"
        />
        <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-navy-950/60 px-3 py-1.5 type-meta font-semibold text-white shadow-sm backdrop-blur-md sm:left-5 sm:top-5">
          <span className="h-1.5 w-1.5 rounded-full bg-cyana-300" aria-hidden />
          Industry {study.index} / 04
        </span>
        <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-2 sm:inset-x-5 sm:bottom-5">
          {study.focus.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/15 bg-navy-950/60 px-3 py-1.5 type-meta font-medium text-white backdrop-blur-md"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function CaseStudyHero({ study }: { study: IndustryCaseStudy }) {
  const badge = PROOF_BADGE[study.proof.kind];
  const BadgeIcon = badge.icon;

  return (
    <section className="relative overflow-hidden bg-gradient-wash pb-14 pt-28 sm:pt-32 lg:pb-20 lg:pt-36">
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 opacity-40" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-0 h-[28rem] w-[28rem] rounded-full bg-glow-hero-cyan"
      />

      <div className="container relative">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 type-small text-muted">
            <li>
              <Link href="/" className="rounded-sm transition-colors hover:text-accent">
                Home
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li>
              <Link href="/#industries" className="rounded-sm transition-colors hover:text-accent">
                Industries
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li>
              <span aria-current="page" className="font-medium text-strong">
                {study.name}
              </span>
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid items-center gap-10 sm:mt-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                <Eyebrow>
                  Industry {study.index} / 04
                </Eyebrow>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 type-meta font-semibold",
                    badge.className,
                  )}
                >
                  <BadgeIcon className="h-3.5 w-3.5 shrink-0" aria-hidden />
                  {study.proof.label}
                </span>
              </div>
              <h1 className="mt-5 max-w-3xl type-h1 text-strong">
                {study.heroTitle}{" "}
                <span className="bg-gradient-to-r from-accent to-highlight bg-clip-text text-transparent">
                  {study.heroAccent}
                </span>
              </h1>
              <p className="mt-6 max-w-xl type-lead text-ink">{study.heroLead}</p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3.5 type-btn text-on-brand shadow-md transition-all hover:-translate-y-0.5 hover:bg-brand-hover"
                >
                  Start a project <ArrowRight className="h-5 w-5" aria-hidden />
                </Link>
                <a
                  href="#solutions"
                  className="inline-flex items-center rounded-full border border-line-strong bg-surface px-8 py-3.5 type-btn text-strong transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                >
                  Explore proposed solutions
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="lg:col-span-5">
            <HeroMedia study={study} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
