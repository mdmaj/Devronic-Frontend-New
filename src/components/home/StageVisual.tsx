"use client";

import { motion } from "framer-motion";
import type { ProcessStep } from "@/types";

/**
 * Stage illustration built entirely from Lucide React icons + CSS surfaces
 * (no hand-drawn SVG). Purely decorative (aria-hidden).
 * A brand-gradient tile carries the stage icon and its lead deliverable badge,
 * while the four activity icons orbit around it as floating cards.
 * Motion is skipped under prefers-reduced-motion.
 */

const SATELLITE_POSITIONS = [
  "left-0 top-3 sm:left-1 sm:top-4",
  "right-0 top-0 sm:right-1 sm:top-1",
  "bottom-6 left-2 sm:bottom-7 sm:left-4",
  "bottom-0 right-2 sm:bottom-1 sm:right-4",
] as const;

const SATELLITE_TONES = [
  "text-royal-600",
  "text-cyana-600",
  "text-electric-500",
  "text-navy-700",
] as const;

const DOTS = [
  "bg-royal-500",
  "bg-cyana-500",
  "bg-electric-500",
  "bg-navy-500",
] as const;

const EASE = [0.22, 0.61, 0.36, 1] as const;

export default function StageVisual({ step, reduce }: { step: ProcessStep; reduce: boolean }) {
  const StageIcon = step.icon;
  const leadDeliverable = step.deliverables[0];
  const LeadDeliverableIcon = leadDeliverable?.icon;

  return (
    <div
      aria-hidden
      className="relative flex h-[11.5rem] w-full max-w-[19rem] items-center justify-center sm:h-[13.5rem] sm:max-w-[21rem] lg:h-[16.5rem] lg:max-w-[23rem]"
    >
      {/* Concentric guides + soft brand glow (CSS only) */}
      <div className="pointer-events-none absolute h-44 w-44 rounded-full border border-dashed border-navy-200/80 sm:h-52 sm:w-52 lg:h-64 lg:w-64" />
      <div className="pointer-events-none absolute h-32 w-32 rounded-full border border-navy-100 sm:h-36 sm:w-36 lg:h-44 lg:w-44" />
      <div className="pointer-events-none absolute h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(15,78,216,0.10),rgba(6,182,212,0.04)_55%,transparent_72%)] sm:h-60 sm:w-60 lg:h-72 lg:w-72" />

      {/* Central stage icon tile */}
      <motion.div
        initial={reduce ? false : { scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={reduce ? { duration: 0 } : { duration: 0.45, ease: EASE }}
        className="relative z-10 flex h-20 w-20 items-center justify-center rounded-[1.5rem] bg-gradient-to-br from-royal-600 via-electric-500 to-cyana-500 text-white shadow-[0_18px_36px_rgba(15,78,216,0.26)] sm:h-24 sm:w-24 lg:h-[6.25rem] lg:w-[6.25rem]"
      >
        <StageIcon className="h-9 w-9 sm:h-10 sm:w-10 lg:h-11 lg:w-11" strokeWidth={1.5} />

        {/* Lead deliverable badge */}
        {LeadDeliverableIcon && (
          <span className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-xl border border-line bg-white text-royal-600 shadow-md sm:h-9 sm:w-9">
            <LeadDeliverableIcon className="h-4 w-4 sm:h-[1.1rem] sm:w-[1.1rem]" strokeWidth={1.75} />
          </span>
        )}
      </motion.div>

      {/* Activity icons orbiting the stage */}
      {step.activities.slice(0, 4).map((activity, i) => {
        const ActivityIcon = activity.icon;
        const position = SATELLITE_POSITIONS[i];
        const tone = SATELLITE_TONES[i];
        const dot = DOTS[i];
        return (
          <motion.div
            key={activity.label}
            className={`absolute z-10 ${position}`}
            initial={reduce ? false : { opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={
              reduce ? { duration: 0 } : { duration: 0.4, delay: 0.12 + i * 0.08, ease: EASE }
            }
          >
            <motion.div
              animate={reduce ? undefined : { y: [0, -4, 0] }}
              transition={
                reduce
                  ? undefined
                  : { duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: i * 0.55 }
              }
              className={`relative flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white shadow-md sm:h-11 sm:w-11 sm:rounded-2xl ${tone}`}
            >
              <ActivityIcon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.75} />
              <span
                className={`absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full ring-2 ring-white ${dot}`}
              />
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
