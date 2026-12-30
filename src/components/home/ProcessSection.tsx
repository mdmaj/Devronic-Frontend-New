"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { processSteps } from "@/data/content";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/**
 * Interactive process timeline: scroll-linked progress rail + selectable
 * stages (real tab semantics). The active stage panel cross-fades.
 */
export default function ProcessSection() {
  const [active, setActive] = useState(0);
  const reduce = usePrefersReducedMotion();
  const railRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // WAI-ARIA tabs keyboard pattern: arrows move between stages (wrapping), Home/End jump to the ends.
  const onTablistKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const n = processSteps.length;
    let next = active;
    if (e.key === "ArrowRight") next = (active + 1) % n;
    else if (e.key === "ArrowLeft") next = (active - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };
  const { scrollYProgress } = useScroll({ target: railRef, offset: ["start 0.85", "end 0.45"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const step = processSteps[active];

  return (
    <section id="process" className="relative overflow-hidden bg-mist py-28 lg:py-40">
      <div className="container relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>How we work</Eyebrow>
            <h2 className="mt-5 font-display text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[0.98] tracking-tight text-navy-900">
              A structured{" "}
              <span className="bg-gradient-to-r from-royal-600 to-cyana-500 bg-clip-text text-transparent">approach</span>
            </h2>
          </div>
          <p className="max-w-sm text-lg leading-relaxed text-ink">
            A structured approach to delivering exceptional results — select a stage to explore it.
          </p>
        </div>

        {/* Progress rail (scroll-linked) */}
        <div ref={railRef} aria-hidden className="relative mt-16 h-px bg-navy-800/10">
          <motion.div
            style={{ scaleX: reduce ? 1 : progress }}
            className="absolute inset-0 origin-left bg-gradient-to-r from-royal-600 via-electric-500 to-cyana-500"
          />
        </div>

        {/* Stage selectors */}
        <div role="tablist" aria-label="Development process stages" onKeyDown={onTablistKeyDown} className="mt-2 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {processSteps.map((s, i) => {
            const selected = i === active;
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
                className={cn(
                  "group rounded-2xl border p-5 text-left transition-all duration-300 focus-visible:outline-none",
                  selected
                    ? "border-navy-800 bg-navy-800 text-white shadow-lg"
                    : "border-transparent bg-transparent text-navy-800 hover:border-line hover:bg-white",
                )}
              >
                <span aria-hidden className={cn("font-display text-4xl font-bold leading-none", selected ? "text-cyana-400" : "text-outline-navy")}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-3 block font-display text-lg font-semibold leading-snug">{s.title}</span>
                <span className={cn("mt-1.5 block h-1 w-8 rounded-full transition-colors", selected ? "bg-gradient-to-r from-electric-400 to-cyana-400" : "bg-navy-800/15 group-hover:bg-royal-400")} />
              </button>
            );
          })}
        </div>

        {/* Active stage panel */}
        <div className="relative mt-8 overflow-hidden rounded-[2rem] border border-line bg-white shadow-md">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              id="process-panel"
              role="tabpanel"
              aria-labelledby={`process-tab-${active}`}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -14 }}
              transition={{ duration: 0.4, ease: [0.22, 0.61, 0.36, 1] }}
              className="grid items-center gap-8 p-8 sm:p-12 lg:grid-cols-12"
            >
              <p aria-hidden className="font-display text-[7rem] font-bold leading-none text-navy-800/[0.07] lg:col-span-3 lg:text-[10rem]">
                {String(active + 1).padStart(2, "0")}
              </p>
              <div className="lg:col-span-6">
                <h3 className="font-display text-3xl font-semibold tracking-tight text-navy-900 lg:text-4xl">{step.title}</h3>
                <p className="mt-4 max-w-xl text-xl leading-relaxed text-ink">{step.description}</p>
              </div>
              <div className="flex gap-3 lg:col-span-3 lg:justify-end">
                <button
                  type="button"
                  onClick={() => setActive((a) => (a - 1 + processSteps.length) % processSteps.length)}
                  aria-label="Previous stage"
                  className="flex h-[3.25rem] w-[3.25rem] items-center justify-center rounded-full border border-line bg-white text-navy-800 shadow-sm transition-all hover:border-navy-800 hover:bg-navy-800 hover:text-white"
                >
                  <ArrowLeft className="h-5 w-5" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => setActive((a) => (a + 1) % processSteps.length)}
                  aria-label="Next stage"
                  className="flex h-[3.25rem] w-[3.25rem] items-center justify-center rounded-full border border-navy-800 bg-navy-800 text-white shadow-md transition-all hover:bg-royal-700"
                >
                  <ArrowRight className="h-5 w-5" aria-hidden />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
