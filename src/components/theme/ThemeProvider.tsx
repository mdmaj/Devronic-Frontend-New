"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { THEME_STORAGE_KEY } from "@/lib/theme";

export type Theme = "light" | "dark";
export type ResolvedTheme = Theme;

const TRANSITION_MS = 380;

interface ThemeContextValue {
  /** Stored preference. Light is the default for first-time visitors. */
  theme: Theme;
  /** Concrete theme currently applied to the document; null until mounted. */
  resolvedTheme: ResolvedTheme | null;
  /** True once the client has read the stored preference. */
  mounted: boolean;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

let transitionTimer: number | undefined;

function readStoredTheme(): Theme {
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (value === "light" || value === "dark") return value;
  } catch {
    // Storage can be blocked (privacy mode); fall back to the light default.
  }
  return "light";
}

function applyTheme(theme: ResolvedTheme, animate: boolean) {
  const root = document.documentElement;
  if (animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.classList.add("theme-transition");
    window.clearTimeout(transitionTimer);
    transitionTimer = window.setTimeout(() => root.classList.remove("theme-transition"), TRANSITION_MS);
  }
  root.classList.toggle("dark", theme === "dark");
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  document
    .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
    .forEach((meta) => {
      // Keep browser chrome (mobile address bar) in sync with manual overrides.
      meta.content = theme === "dark" ? "#090909" : "#ffffff";
    });
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme | null>(null);
  const [mounted, setMounted] = useState(false);
  const themeRef = useRef<Theme>("light");

  useEffect(() => {
    const stored = readStoredTheme();
    themeRef.current = stored;
    setThemeState(stored);
    applyTheme(stored, false);
    setResolvedTheme(stored);
    setMounted(true);

    // Keep multiple open tabs in sync when the preference changes.
    const onStorage = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY) return;
      const nextTheme = readStoredTheme();
      themeRef.current = nextTheme;
      setThemeState(nextTheme);
      applyTheme(nextTheme, true);
      setResolvedTheme(nextTheme);
    };
    window.addEventListener("storage", onStorage);

    return () => {
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const setTheme = useCallback((next: Theme) => {
    themeRef.current = next;
    setThemeState(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage failures; the in-memory choice still applies.
    }
    applyTheme(next, true);
    setResolvedTheme(next);
  }, []);

  const toggleTheme = useCallback(() => {
    const current =
      resolvedTheme ?? (document.documentElement.classList.contains("dark") ? "dark" : "light");
    setTheme(current === "dark" ? "light" : "dark");
  }, [resolvedTheme, setTheme]);

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, resolvedTheme, mounted, setTheme, toggleTheme }),
    [theme, resolvedTheme, mounted, setTheme, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside ThemeProvider");
  return context;
}
