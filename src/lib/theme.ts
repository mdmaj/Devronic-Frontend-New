/**
 * Shared theme storage key.
 *
 * Kept in a server-safe module (no "use client") because the root layout's
 * pre-paint inline script needs the real string during server rendering;
 * importing it from a Client Component yields an unresolved client reference.
 */
export const THEME_STORAGE_KEY = "devronic-theme";
