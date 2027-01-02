"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Cpu,
  ListChecks,
  PackageCheck,
} from "lucide-react";
import { Eyebrow } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import StageVisual from "./StageVisual";
import { processSteps } from "@/data/content";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

const EASE = [0.22, 0.61, 0.36, 1] as const;

/**
 * Interactive Project Journey.
 * A connected editorial timeline (horizontal on desktop, vertical on mobile)
 * drives one editorial stage panel with activities, deliverables, relevant
 * technologies and a Lucide-icon stage visual. WAI-ARIA tabs pattern
 * with roving tabindex and arrow / Home / End keyboard navigation.
 */
export default function ProcessSection() {
  const [active, setActive] = useState(0);
  const reduce = usePrefersReducedMotion();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const total = processSteps.length;
  const step = processSteps[active];
  const StepIcon = step.icon;
  const previous = processSteps[(active - 1 + total) % total];
  const next = processSteps[(active + 1) % total];
  const progressPercent = total > 1 ? (active / (total - 1)) * 100 : 0;

  // Arrow keys move between stages in both orientations (desktop horizontal,
  // mobile vertical); Home / End jump to the ends.
  const onTablistKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    let target: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") target = (active + 1) % total;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") target = (active - 1 + total) % total;
    else if (e.key === "Home") target = 0;
    else if (e.key === "End") target = total - 1;
    if (target === null) return;
    e.preventDefault();
    setActive(target);
    tabRefs.current[target]?.focus();
  };

  return (
    <section id="process" className="relative overflow-hidden bg-mist py-14 sm:py-16 lg:py-20">
      <p
        aria-hidden
        className="pointer-events-none absolute -top-6 right-0 select-none font-display text-[15vw] font-bold uppercase leading-none text-ghost/[0.03]"
      >
        Process
      </p>

      <div className="container relative">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <Reveal>
            <Eyebrow>How we work</Eyebrow>
            <h2 className="mt-3 type-h2 text-strong">
              A structured{" "}
              <span className="bg-gradient-to-r from-accent to-highlight bg-clip-text text-transparent">
                approach
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-md type-body text-ink">
              A structured approach to delivering exceptional results — select a stage to explore it.
            </p>
          </Reveal>
        </div>

        {/* Connected journey navigation */}
        <div className="relative mt-7 lg:mt-9">
          <div
            role="tablist"
            aria-label="Development process stages"
            onKeyDown={onTablistKeyDown}
            className="relative grid grid-cols-1 border-t border-hairline/10 md:grid-cols-4 md:border-t-0"
          >
            {/* Horizontal connector (tablet + desktop): spans stage 01 to stage 04 */}
            <div
              aria-hidden
              className="pointer-events-none absolute left-0 right-[25%] top-[6px] hidden h-px -translate-y-1/2 bg-hairline/10 md:block"
            >
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-accent via-accent-mid to-highlight"
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={reduce ? { duration: 0 } : { duration: 0.55, ease: EASE }}
              />
            </div>

            {/* Vertical connector (mobile): spans first to last stage centres */}
            <div
              aria-hidden
              className="pointer-events-none absolute bottom-[12.5%] left-[6px] top-[12.5%] w-px -translate-x-1/2 bg-hairline/10 md:hidden"
            >
              <motion.div
                className="absolute inset-x-0 top-0 w-px bg-gradient-to-b from-accent via-accent-mid to-highlight"
                initial={false}
                animate={{ height: `${progressPercent}%` }}
                transition={reduce ? { duration: 0 } : { duration: 0.55, ease: EASE }}
              />
            </div>

            {processSteps.map((s, i) => {
              const selected = i === active;
              const StageIcon = s.icon;
              return (
                <button
                  key={s.title}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`process-tab-${i}`}
                  aria-selected={selected}
                  aria-controls="process-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  className="group relative flex min-h-[3.75rem] items-center gap-3 border-b border-hairline/10 py-2.5 pl-7 pr-1 text-left focus-visible:outline-none sm:gap-4 md:h-auto md:flex-col md:items-start md:gap-0 md:border-b-0 md:py-0 md:pb-1.5 md:pl-0 md:pr-4 md:pt-5 xl:pr-6 xl:pt-6"
                >
                  {/* Node on the connector */}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute left-0 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 transition-all duration-300 md:top-0 md:translate-y-0",
                      selected
                        ? "border-accent bg-accent shadow-node"
                        : "border-line-strong bg-mist group-hover:border-accent/60",
                    )}
                  />

                  {/* Large stage number + stage icon */}
                  <span className="flex shrink-0 items-center gap-2 md:gap-2.5">
                    <span
                      aria-hidden
                      className={cn(
                        "font-display text-xl font-bold leading-none tracking-[-0.02em] transition-opacity duration-300 sm:text-2xl xl:text-[2rem]",
                        selected
                          ? "bg-gradient-to-r from-accent to-highlight bg-clip-text text-transparent opacity-100"
                          : "text-outline-navy opacity-80 group-hover:opacity-100",
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-all duration-300 sm:h-8 sm:w-8 sm:rounded-xl",
                        selected
                          ? "border-accent-line bg-accent-soft text-accent shadow-sm"
                          : "border-line bg-surface/70 text-faint group-hover:border-accent-line group-hover:text-accent",
                      )}
                    >
                      <StageIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={1.75} />
                    </span>
                  </span>

                  {/* Stage title */}
                  <span
                    className={cn(
                      "font-display text-[0.95rem] font-semibold leading-snug tracking-[-0.01em] transition-colors duration-300 sm:text-base md:mt-2",
                      selected ? "text-strong" : "text-strong/70 group-hover:text-strong",
                    )}
                  >
                    {s.title}
                  </span>

                  {/* Active underline (tablet + desktop) */}
                  <span
                    aria-hidden
                    className={cn(
                      "mt-2 hidden h-[2px] rounded-full transition-all duration-300 md:block",
                      selected
                        ? "w-8 bg-gradient-to-r from-accent to-highlight"
                        : "w-4 bg-hairline/15 group-hover:w-6 group-hover:bg-accent/50",
                    )}
                  />

                  {/* Mobile affordance */}
                  <ChevronRight
                    aria-hidden
                    className={cn(
                      "ml-auto h-4 w-4 shrink-0 transition-all duration-300 md:hidden",
                      selected
                        ? "text-accent"
                        : "text-faint group-hover:translate-x-0.5 group-hover:text-muted",
                    )}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Active stage panel */}
        <div className="relative mt-5 overflow-hidden rounded-[1.5rem] border border-line bg-surface shadow-md lg:mt-6 lg:rounded-[1.75rem]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              id="process-panel"
              role="tabpanel"
              aria-labelledby={`process-tab-${active}`}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.26, ease: EASE }}
              className="grid lg:grid-cols-12"
            >
              {/* Editorial content */}
              <div className="flex flex-col p-5 sm:p-7 lg:col-span-7 lg:p-8 xl:p-9">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-line bg-accent-soft px-3 py-1 type-eyebrow text-accent">
                      <StepIcon className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
                      Stage {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                    </span>
                    <span aria-hidden className="hidden h-px w-8 bg-gradient-to-r from-accent/50 to-transparent sm:block" />
                  </div>

                  {/* Previous / next stage controls */}
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setActive((a) => (a - 1 + total) % total)}
                      aria-label={`Previous stage: ${previous.title}`}
                      title={`Previous stage: ${previous.title}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface text-strong transition-all duration-300 hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActive((a) => (a + 1) % total)}
                      aria-label={`Next stage: ${next.title}`}
                      title={`Next stage: ${next.title}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-on-primary shadow-sm transition-all duration-300 hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </button>
                  </div>
                </div>

                <h3 className="mt-3 type-h3 text-strong">
                  {step.title}
                </h3>
                <p className="mt-2.5 max-w-xl type-body text-ink">{step.description}</p>

                <div className="mt-5 grid gap-6 border-t border-line pt-5 sm:grid-cols-2">
                  <div>
                    <p className="flex items-center gap-1.5 type-eyebrow text-muted">
                      <ListChecks className="h-3.5 w-3.5 text-accent" aria-hidden />
                      Key activities
                    </p>
                    <ul className="mt-3 space-y-2">
                      {step.activities.map((activity) => {
                        const ActivityIcon = activity.icon;
                        return (
                          <li
                            key={activity.label}
                            className="flex items-start gap-2.5 type-small text-strong"
                          >
                            <span
                              aria-hidden
                              className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent"
                            >
                              <ActivityIcon className="h-3 w-3" strokeWidth={2} />
                            </span>
                            {activity.label}
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="flex items-center gap-1.5 type-eyebrow text-muted">
                        <PackageCheck className="h-3.5 w-3.5 text-accent" aria-hidden />
                        Deliverables
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {step.deliverables.map((deliverable) => {
                          const DeliverableIcon = deliverable.icon;
                          return (
                            <li
                              key={deliverable.label}
                              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 type-meta text-strong shadow-sm"
                            >
                              <DeliverableIcon
                                className="h-3.5 w-3.5 shrink-0 text-accent"
                                strokeWidth={1.9}
                                aria-hidden
                              />
                              {deliverable.label}
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    {step.technologies && step.technologies.length > 0 && (
                      <div>
                        <p className="flex items-center gap-1.5 type-eyebrow text-muted">
                          <Cpu className="h-3.5 w-3.5 text-accent" aria-hidden />
                          Technologies
                        </p>
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                          {step.technologies.map((tech) => (
                            <li
                              key={tech}
                              className="rounded-full bg-mist px-2.5 py-1 type-meta text-strong"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Stage illustration */}
              <div className="relative flex min-h-[11.5rem] items-center justify-center overflow-hidden border-t border-line bg-gradient-stage p-4 sm:min-h-[14rem] sm:p-6 lg:col-span-5 lg:min-h-[19rem] lg:border-l lg:border-t-0">
                <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 opacity-40" />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-glow-panel"
                />
                <StageVisual step={step} reduce={reduce} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
