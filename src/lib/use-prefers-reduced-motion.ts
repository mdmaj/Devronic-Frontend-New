"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * SSR-safe reduced-motion flag: `false` on the server and during hydration,
 * then reflects the user's preference after mount. Branching rendered markup
 * on the raw `useReducedMotion()` value causes React hydration mismatches
 * (and a full client re-render) for users who prefer reduced motion.
 */
export function usePrefersReducedMotion(): boolean {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && !!reduce;
}
