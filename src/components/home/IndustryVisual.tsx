import Image from "next/image";
import {
  Activity,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  GraduationCap,
  HeartPulse,
  Layers,
  PlayCircle,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  TrendingUp,
  Users,
  Video,
} from "lucide-react";
import type { Industry } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Bespoke visual panels for the Industries showcase.
 * EdTech and Healthcare are built from semantic UI surfaces; E-commerce and
 * Startups use existing Devronic imagery with floating interface details.
 * All hover motion is CSS-driven and disabled by the global reduced-motion rule.
 */

const ED_TECH_MODULES = [
  { label: "Foundations", icon: BookOpen, state: "done" },
  { label: "Interactive lessons", icon: PlayCircle, state: "active" },
  { label: "Assessments", icon: ClipboardCheck, state: "queued" },
] as const;

function EdTechVisual({ focus }: { focus: string[] }) {
  return (
    <div
      aria-hidden
      className="relative min-h-[19rem] w-full overflow-hidden rounded-[2rem] border border-line bg-gradient-stage shadow-md transition-all duration-500 group-hover:border-accent/40 group-hover:shadow-xl sm:min-h-[24rem] lg:aspect-[16/10] lg:min-h-[25rem]"
    >
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-glow-panel" />

      <div className="relative flex h-full flex-col p-4 sm:p-5 lg:p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex min-w-0 items-center gap-2 rounded-full border border-line bg-surface/90 px-3 py-1.5 type-meta font-semibold text-strong shadow-sm backdrop-blur">
            <GraduationCap className="h-4 w-4 shrink-0 text-accent" />
            <span className="truncate">{focus[0]}</span>
          </span>
          <span className="flex shrink-0 items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-royal-400" />
            <span className="h-2 w-2 rounded-full bg-electric-400" />
            <span className="h-2 w-2 rounded-full bg-cyana-400" />
          </span>
        </div>

        <div className="mt-4 flex min-h-0 flex-1 gap-3 sm:mt-5 sm:gap-4">
          <div className="flex min-w-0 flex-1 flex-col rounded-[1.35rem] border border-line bg-surface/95 p-3 shadow-md transition-transform duration-500 group-hover:-translate-y-1 sm:p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="type-eyebrow text-accent">Learning path</span>
              <span className="hidden rounded-full bg-accent-soft px-2.5 py-1 type-meta text-accent sm:inline-flex">
                In progress
              </span>
            </div>
            <div className="mt-3 hidden items-center gap-3 rounded-2xl border border-accent-line bg-gradient-to-r from-accent-soft to-surface p-3 sm:flex">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-on-brand shadow-sm">
                <PlayCircle className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate type-small font-semibold text-strong">Continue learning</p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface">
                  <span className="block h-full w-[64%] rounded-full bg-gradient-to-r from-accent to-highlight" />
                </div>
              </div>
            </div>
            <div className="mt-3 flex flex-1 flex-col justify-center gap-2">
              {ED_TECH_MODULES.map((module) => {
                const Icon = module.icon;
                const active = module.state === "active";
                return (
                  <div
                    key={module.label}
                    className={cn(
                      "flex items-center gap-2.5 rounded-xl border px-2.5 py-2 sm:gap-3 sm:px-3",
                      active ? "border-accent-line bg-accent-soft" : "border-line bg-mist/60",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
                        active ? "bg-brand text-on-brand" : "bg-surface text-accent",
                      )}
                    >
                      <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </span>
                    <span className="min-w-0 flex-1 truncate type-small font-medium text-strong">
                      {module.label}
                    </span>
                    {module.state === "done" ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                    ) : (
                      <span
                        className={cn(
                          "h-1.5 w-1.5 shrink-0 rounded-full",
                          active ? "bg-accent" : "bg-line-strong",
                        )}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="hidden w-[34%] max-w-[11.5rem] flex-col gap-3 sm:flex">
            <div className="flex flex-1 flex-col items-center justify-center rounded-[1.35rem] border border-line bg-surface/95 p-3 shadow-md transition-transform duration-500 group-hover:-translate-y-0.5 sm:p-4">
              <div className="relative flex h-20 w-20 items-center justify-center sm:h-24 sm:w-24">
                <svg viewBox="0 0 96 96" className="h-full w-full -rotate-90">
                  <circle cx="48" cy="48" r="38" fill="none" strokeWidth="8" className="stroke-line" />
                  <circle
                    cx="48"
                    cy="48"
                    r="38"
                    fill="none"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray="238.76"
                    strokeDashoffset="86"
                    className="stroke-accent transition-[stroke-dashoffset] duration-700 group-hover:[stroke-dashoffset:60]"
                  />
                </svg>
                <span className="absolute font-display text-lg font-bold text-strong">64%</span>
              </div>
              <span className="mt-2 type-meta text-muted">Course progress</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-[1.35rem] border border-line bg-surface/95 px-3 py-2.5 shadow-sm transition-transform duration-500 group-hover:translate-y-0.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Users className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <span className="min-w-0 truncate type-meta font-semibold text-strong">{focus[1]}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HealthcareVisual({ focus }: { focus: string[] }) {
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[34rem]">
      <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-white/[0.06] p-3 shadow-2xl backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-1 sm:p-4">
        <div className="flex items-center justify-between gap-3 px-1 pb-3">
          <span className="inline-flex items-center gap-2 type-meta font-semibold text-white">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-electric-500 to-cyana-500 text-white">
              <HeartPulse className="h-4 w-4" />
            </span>
            {focus[0]}
          </span>
          <span className="inline-flex items-center gap-2 type-meta text-navy-100">
            <span className="h-2 w-2 rounded-full bg-cyana-300" />
            Connected
          </span>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-navy-950/70 p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="type-eyebrow text-cyana-300">Vitals</p>
              <p className="mt-1 type-small text-navy-100">Live monitoring</p>
            </div>
            <Activity className="h-4 w-4 text-cyana-300" />
          </div>
          <svg viewBox="0 0 480 120" className="mt-3 h-24 w-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="industry-ecg" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="var(--ecg-start)" stopOpacity="0.2" />
                <stop offset="0.35" stopColor="var(--ecg-start)" />
                <stop offset="0.75" stopColor="var(--ecg-end)" />
                <stop offset="1" stopColor="var(--ecg-end)" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <path
              d="M0 62 H72 L88 62 L100 36 L116 94 L132 48 L146 62 H222 L238 62 L250 30 L268 96 L284 46 L300 62 H376 L392 62 L404 38 L420 88 L434 52 L448 62 H480"
              fill="none"
              stroke="url(#industry-ecg)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-3 transition-transform duration-500 group-hover:-translate-y-0.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-cyana-300">
              <Video className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <p className="mt-2.5 type-meta font-semibold text-white">{focus[1]}</p>
            <div className="mt-2.5 space-y-1.5">
              <span className="block h-1.5 w-full rounded-full bg-white/20" />
              <span className="block h-1.5 w-2/3 rounded-full bg-white/10" />
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-3 transition-transform duration-500 group-hover:translate-y-0.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-cyana-300">
              <ClipboardList className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <p className="mt-2.5 type-meta font-semibold text-white">{focus[2]}</p>
            <div className="mt-2.5 space-y-1.5">
              <span className="block h-1.5 w-5/6 rounded-full bg-white/20" />
              <span className="block h-1.5 w-1/2 rounded-full bg-white/10" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -right-3 -top-4 hidden items-center gap-2 rounded-full border border-white/20 bg-navy-900/90 px-3.5 py-2 type-meta font-semibold text-white shadow-xl backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-1 lg:flex">
        <ShieldCheck className="h-4 w-4 text-cyana-300" />
        Secure care
      </div>
      <div className="absolute -bottom-5 left-4 hidden items-center gap-2 rounded-2xl border border-white/15 bg-navy-900/90 px-3.5 py-2.5 shadow-xl backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-0.5 lg:flex">
        <CalendarCheck className="h-4 w-4 text-cyana-300" />
        <span className="type-meta font-semibold text-white">Appointments</span>
      </div>
    </div>
  );
}

function EcommerceVisual({ industry }: { industry: Industry }) {
  const image = industry.image;
  if (!image) return null;

  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-glow-stage opacity-70"
      />
      <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-line bg-mist shadow-md transition-all duration-500 group-hover:border-accent/40 group-hover:shadow-xl sm:aspect-[16/11]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 720px, 100vw"
          style={{ objectPosition: image.position ?? "50% 50%" }}
          className="object-cover transition-transform duration-[900ms] ease-out will-change-transform group-hover:scale-[1.05]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/10 to-transparent"
        />

        <span
          aria-hidden
          className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-navy-950/60 px-3.5 py-2 type-meta font-semibold text-white shadow-sm backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-0.5 sm:left-5 sm:top-5"
        >
          <ShoppingBag className="h-4 w-4 text-cyana-300" />
          {industry.focus[0]}
        </span>

        <div
          aria-hidden
          className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3 sm:bottom-5 sm:left-5 sm:right-5"
        >
          <div className="rounded-2xl border border-white/15 bg-navy-950/65 px-4 py-3 shadow-lg backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-0.5">
            <p className="type-eyebrow text-cyana-300">Commerce platform</p>
            <p className="mt-1 type-small font-medium text-white">{industry.focus[1]}</p>
          </div>
          <span className="hidden rounded-full border border-white/15 bg-white/10 px-3.5 py-2 type-meta font-semibold text-white backdrop-blur-md sm:inline-flex">
            {industry.focus[2]}
          </span>
        </div>
      </div>
    </div>
  );
}

function StartupsVisual({ industry }: { industry: Industry }) {
  const image = industry.image;
  if (!image) return null;

  const steps = [
    { label: industry.focus[0], icon: Rocket },
    { label: industry.focus[1], icon: Layers },
    { label: industry.focus[2], icon: TrendingUp },
  ].filter((step) => Boolean(step.label));

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-line bg-mist shadow-md transition-all duration-500 group-hover:border-accent/40 group-hover:shadow-xl">
      <div className="relative aspect-[16/11] sm:aspect-[21/10] lg:aspect-[21/8]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 1200px, 100vw"
          style={{ objectPosition: image.position ?? "50% 45%" }}
          className="object-cover transition-transform duration-[900ms] ease-out will-change-transform group-hover:scale-[1.04]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/45 to-navy-950/5"
        />

        <div className="absolute inset-x-4 bottom-4 sm:inset-x-8 sm:bottom-8">
          <div className="max-w-xl rounded-2xl border border-white/15 bg-navy-950/60 p-3.5 shadow-xl backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-1 sm:p-4">
            <p className="type-eyebrow text-cyana-300">From idea to launch</p>
            <ol className="mt-3 grid gap-2.5 sm:grid-cols-3 sm:gap-3">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <li key={step.label} className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/10 text-cyana-300">
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <span className="min-w-0 type-meta font-semibold text-white">{step.label}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function IndustryVisual({ industry }: { industry: Industry }) {
  switch (industry.slug) {
    case "edtech":
      return <EdTechVisual focus={industry.focus} />;
    case "healthcare":
      return <HealthcareVisual focus={industry.focus} />;
    case "ecommerce":
      return <EcommerceVisual industry={industry} />;
    case "startups":
      return <StartupsVisual industry={industry} />;
    default:
      return null;
  }
}
