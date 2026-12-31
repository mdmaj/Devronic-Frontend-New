"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import type { FaqItem } from "@/types";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/**
 * Accessible FAQ accordion: one panel open at a time, real buttons with
 * aria-expanded / aria-controls, and arrow/Home/End keyboard navigation.
 * Height animation is skipped entirely under prefers-reduced-motion.
 */
export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduce = usePrefersReducedMotion();
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const focusAt = (index: number) => {
    const n = items.length;
    buttonRefs.current[((index % n) + n) % n]?.focus();
  };

  const onButtonKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      focusAt(index + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      focusAt(index - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      focusAt(0);
    } else if (e.key === "End") {
      e.preventDefault();
      focusAt(items.length - 1);
    }
  };

  return (
    <div className="border-t border-navy-800/10">
      {items.map((item, i) => {
        const open = openIndex === i;
        const buttonId = `faq-button-${i}`;
        const panelId = `faq-panel-${i}`;
        return (
          <div key={item.question} className="border-b border-navy-800/10">
            <h3>
              <button
                ref={(el) => {
                  buttonRefs.current[i] = el;
                }}
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : i)}
                onKeyDown={(e) => onButtonKeyDown(e, i)}
                className="group flex w-full items-start justify-between gap-5 rounded-lg py-6 text-left"
              >
                <span
                  className={cn(
                    "font-display text-lg font-semibold leading-snug tracking-tight transition-colors sm:text-xl",
                    open ? "text-royal-700" : "text-navy-900 group-hover:text-royal-700",
                  )}
                >
                  {item.question}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                    open
                      ? "rotate-45 border-royal-600 bg-royal-600 text-white"
                      : "border-navy-200 bg-white text-navy-800 group-hover:border-royal-400 group-hover:text-royal-700",
                  )}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  key={panelId}
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 0.61, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-7 pr-4 text-base leading-relaxed text-ink sm:pr-12 sm:text-[1.0625rem]">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
