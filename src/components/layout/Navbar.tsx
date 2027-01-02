"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { LogoLockup } from "@/components/ui/Logo";
import ThemeToggle from "@/components/theme/ThemeToggle";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const links = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/#industries" },
  { label: "About", href: "/about" },
];

const servicePaths = new Set(services.map((service) => service.href));

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hash, setHash] = useState("");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("popstate", syncHash);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("popstate", syncHash);
    };
  }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";

    // Close the overlay if the viewport grows to the desktop layout, so the
    // hidden menu can never leave body scroll locked.
    const desktop = window.matchMedia("(min-width: 768px)");
    const onDesktop = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    if (desktop.matches) setOpen(false);
    desktop.addEventListener("change", onDesktop);

    const focusables = () => {
      const els: HTMLElement[] = [];
      if (toggleRef.current) els.push(toggleRef.current);
      if (menuRef.current) {
        els.push(...Array.from(menuRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")));
      }
      return els.filter((el) => el.getClientRects().length > 0);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const list = focusables();
      if (list.length === 0) return;
      const first = list[0];
      const last = list[list.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (!active || !list.includes(active)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  // Next.js updates the hash through history.pushState (no hashchange event), so the
  // active indicator is synced from link clicks as well as native hash/back-forward changes.
  const onNavClick = (href: string) => {
    if (href.includes("#")) setHash(`#${href.split("#")[1]}`);
    else if (href === "/") setHash("");
  };

  // Hash links (e.g. Industries -> /#industries) are only active when their anchor is in the URL.
  // Industry detail routes (/industries/[slug]) also highlight Industries, and Home steps aside
  // for /#industries so it highlights Industries rather than Home.
  const isActive = (href: string) => {
    if (href.includes("#")) {
      const [path, anchor] = href.split("#");
      if (anchor === "industries" && pathname?.startsWith("/industries")) return true;
      return pathname === (path || "/") && hash === `#${anchor}`;
    }
    if (href === "/") return pathname === "/" && hash !== "#industries";
    if (href === "/services") {
      return pathname === "/services" || (!!pathname && servicePaths.has(pathname));
    }
    return !!pathname?.startsWith(href);
  };

  return (
    <>
      {/* Floating pill navbar — fixed, centered, max 1200px */}
      <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-3 sm:top-5 sm:px-5 md:px-8 xl:px-10">
        <div
          className={cn(
            "flex w-full max-w-[1200px] items-center justify-between gap-2 rounded-full border px-3 py-2.5 transition-all duration-300 sm:gap-4 sm:px-5 lg:px-6",
            scrolled
              ? "border-hairline/10 bg-surface/90 shadow-nav-scrolled backdrop-blur-xl"
              : "border-hairline/[0.07] bg-surface/80 shadow-nav backdrop-blur-md",
          )}
        >
          <Link href="/" className="shrink-0 rounded-lg">
            <LogoLockup />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-6 md:flex lg:gap-9">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => onNavClick(l.href)}
                aria-current={isActive(l.href) ? (l.href.includes("#") ? "location" : "page") : undefined}
                className={cn(
                  "group relative whitespace-nowrap py-2 type-nav text-ink transition-colors hover:text-strong",
                  isActive(l.href) && "text-strong",
                )}
              >
                {l.label}
                <span aria-hidden className={cn("absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-gradient-to-r from-accent to-highlight transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100", isActive(l.href) && "origin-left scale-x-100")} />
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <ThemeToggle />
            <Link
              href="/contact"
              className="group hidden h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-primary pl-5 pr-1.5 type-btn text-on-primary transition-colors hover:bg-primary-hover md:inline-flex lg:h-11 lg:pl-6"
            >
              Start a project
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-on-primary/15 transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" aria-hidden />
              </span>
            </Link>

            <button
              ref={toggleRef}
              type="button"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface p-0 type-btn text-strong sm:h-11 sm:w-auto sm:gap-2 sm:px-4 md:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
              <span className="sr-only sm:not-sr-only">{open ? "Close" : "Menu"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu (sibling of header — below the pill) */}
      <AnimatePresence>
        {open && (
          <motion.nav
            ref={menuRef}
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 0.61, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-canvas pb-[env(safe-area-inset-bottom)] pt-[calc(var(--header-h)+1.5rem)] md:hidden"
          >
            <div className="dot-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden />
            <ul className="container relative space-y-1">
              {[...links, { label: "Contact", href: "/contact" }].map((l, i) => (
                <motion.li
                  key={l.href + l.label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.35 }}
                >
                  <Link
                    href={l.href}
                    onClick={() => {
                      onNavClick(l.href);
                      setOpen(false);
                    }}
                    className="group flex min-h-16 items-center justify-between py-4"
                  >
                    <span className="type-h2 text-strong transition-colors group-hover:text-accent">{l.label}</span>
                    <ArrowUpRight className="h-6 w-6 text-highlight opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="container relative border-t border-line py-5 text-sm text-muted sm:py-7">
              <p>{site.legalName}</p>
              <p className="mt-1.5">
                <a href={`mailto:${site.email}`} className="font-medium text-strong">{site.email}</a>
                {"  ·  "}
                <a href={site.phoneHref} className="font-medium text-strong">{site.phoneDisplay}</a>
              </p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
