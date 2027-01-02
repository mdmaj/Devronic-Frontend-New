"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { services, type ServiceEntry } from "@/data/services";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

/**
 * Home “What we do” carousel.
 *
 * One horizontal track of six service cards. Auto-advance is driven by a
 * single requestAnimationFrame that nudges the scroller’s native scrollLeft
 * (the scroll position *is* the animation state, so native swipe, trackpad,
 * shift-wheel, scrollbar drag and auto-play all stay in sync). The track is
 * rendered three times so the wrap at the end of the scroll range lands on an
 * identical copy — no visible jump at any viewport width. Only the first copy
 * is exposed to assistive tech and keyboard tab order.
 */
const COPIES = 3;
const AUTO_SCROLL_SPEED = 46; // px per second — slow, continuous, right-to-left
const RESUME_DELAY = 1600; // ms before auto-advance resumes after touch / wheel input

/** Small, reduced-motion-aware entrance used by the primary set of cards. */
function CardEntrance({
  children,
  delay,
  className,
}: {
  children: ReactNode;
  delay: number;
  className?: string;
}) {
  const reduce = usePrefersReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Each discipline gets one technical line-art motif over the photo — a small
 * visual signature rather than a repeating decorative pattern. The accent
 * strokes draw in on hover / keyboard focus.
 */
function DisciplineMotif({ slug }: { slug: string }) {
  switch (slug) {
    case "websites":
      return (
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-3.5 right-3.5 text-white/65 transition-transform duration-700 ease-out group-hover:-translate-y-0.5 sm:bottom-4 sm:right-4"
        >
          <svg
            viewBox="0 0 112 80"
            className="h-auto w-[6rem] sm:w-[6.75rem]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="8" y="10" width="88" height="60" rx="6" />
            <path d="M8 22H96" />
            <circle cx="15" cy="16" r="1.1" fill="currentColor" stroke="none" />
            <circle cx="20" cy="16" r="1.1" fill="currentColor" stroke="none" />
            <circle cx="25" cy="16" r="1.1" fill="currentColor" stroke="none" />
            <rect x="15" y="29" width="40" height="22" rx="2.5" />
            <path d="M15 56H55M15 61H42" />
            <rect x="62" y="29" width="26" height="10" rx="2" />
            <rect x="62" y="43" width="26" height="8" rx="2" />
            <path
              pathLength={1}
              stroke="currentColor"
              className="motif-draw text-cyana-300"
              d="M15 65H88"
            />
            <path
              pathLength={1}
              stroke="currentColor"
              className="motif-draw text-cyana-300"
              style={{ transitionDelay: "120ms" }}
              d="M62 57H88"
            />
          </svg>
        </div>
      );
    case "mobile-apps":
      return (
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-3.5 right-3.5 text-white/65 transition-transform duration-700 ease-out group-hover:-translate-y-0.5 sm:bottom-4 sm:right-4"
        >
          <svg
            viewBox="0 0 112 80"
            className="h-auto w-[6rem] sm:w-[6.75rem]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="56" y="8" width="34" height="64" rx="7" opacity="0.35" />
            <rect x="46" y="12" width="34" height="60" rx="7" />
            <path d="M57 19H69" />
            <rect x="52" y="25" width="22" height="15" rx="2.5" />
            <path d="M52 47H74M52 53H67" />
            <path d="M59 65H67" />
            <circle cx="34" cy="40" r="2" fill="currentColor" stroke="none" />
            <path
              pathLength={1}
              stroke="currentColor"
              className="motif-draw text-cyana-300"
              d="M28 33C22 36 22 44 28 47"
            />
            <path
              pathLength={1}
              stroke="currentColor"
              className="motif-draw text-cyana-300"
              style={{ transitionDelay: "120ms" }}
              d="M23 28C14 34 14 46 23 52"
            />
          </svg>
        </div>
      );
    case "ai-ml":
      return (
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-3.5 right-3.5 text-white/65 transition-transform duration-700 ease-out group-hover:-translate-y-0.5 sm:bottom-4 sm:right-4"
        >
          <svg
            viewBox="0 0 112 80"
            className="h-auto w-[6rem] sm:w-[6.75rem]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <g opacity="0.6">
              <path d="M16 54L36 32L56 44L76 20L96 36" />
              <path d="M36 32L56 16L76 20" opacity="0.7" />
              <path d="M36 32L56 58L76 46L96 36" opacity="0.7" />
            </g>
            <g fill="currentColor" stroke="none">
              <circle cx="16" cy="54" r="2" />
              <circle cx="36" cy="32" r="2.6" />
              <circle cx="56" cy="44" r="1.9" />
              <circle cx="76" cy="20" r="2.4" />
              <circle cx="96" cy="36" r="2" />
              <circle cx="56" cy="16" r="1.4" />
              <circle cx="56" cy="58" r="1.5" />
              <circle cx="76" cy="46" r="1.7" />
            </g>
            <path
              pathLength={1}
              stroke="currentColor"
              className="motif-draw text-cyana-300"
              d="M16 54L36 32L56 44L76 20L96 36"
            />
            <circle
              pathLength={1}
              stroke="currentColor"
              className="motif-draw text-cyana-300"
              cx="56"
              cy="44"
              r="9"
            />
          </svg>
        </div>
      );
    case "graphic-design":
      return (
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-3.5 right-3.5 flex flex-col items-end gap-2 text-white/65 transition-transform duration-700 ease-out group-hover:-translate-y-0.5 sm:bottom-4 sm:right-4"
        >
          <svg
            viewBox="0 0 112 62"
            className="h-auto w-[6rem] sm:w-[6.75rem]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 18V9H21M100 44V53H91" />
            <circle cx="56" cy="31" r="12" />
            <circle cx="56" cy="31" r="3.5" />
            <path d="M56 12V22M56 40V50M37 31H47M65 31H75" />
            <path
              pathLength={1}
              stroke="currentColor"
              className="motif-draw text-cyana-300"
              d="M44 43L68 19"
            />
          </svg>
          <div className="flex items-center gap-1.5">
            {["bg-royal-500", "bg-electric-500", "bg-cyana-400", "bg-white/90"].map(
              (swatch, index) => (
                <span
                  key={swatch}
                  className={cn(
                    "h-2.5 w-2.5 rounded-[2px] border border-white/50 transition-transform duration-500 ease-out group-hover:-translate-y-1",
                    swatch,
                  )}
                  style={{ transitionDelay: `${index * 55}ms` }}
                />
              ),
            )}
          </div>
        </div>
      );
    case "ui-ux":
      return (
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-3.5 right-3.5 text-white/65 transition-transform duration-700 ease-out group-hover:-translate-y-0.5 sm:bottom-4 sm:right-4"
        >
          <svg
            viewBox="0 0 112 80"
            className="h-auto w-[6rem] sm:w-[6.75rem]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 60H32M56 20H34M56 20H78M100 54H78" opacity="0.45" />
            <path d="M12 60C32 60 34 20 56 20C78 20 78 54 100 54" />
            <rect x="8" y="56" width="8" height="8" rx="1.5" fill="currentColor" stroke="none" />
            <rect x="52" y="16" width="8" height="8" rx="1.5" fill="currentColor" stroke="none" />
            <rect x="96" y="50" width="8" height="8" rx="1.5" fill="currentColor" stroke="none" />
            <circle cx="32" cy="60" r="2.2" fill="currentColor" stroke="none" />
            <circle cx="34" cy="20" r="2.2" fill="currentColor" stroke="none" />
            <circle cx="78" cy="20" r="2.2" fill="currentColor" stroke="none" />
            <circle cx="78" cy="54" r="2.2" fill="currentColor" stroke="none" />
            <path
              pathLength={1}
              stroke="currentColor"
              className="motif-draw text-cyana-300"
              d="M12 60C32 60 34 20 56 20C78 20 78 54 100 54"
            />
          </svg>
        </div>
      );
    case "digital-marketing-seo":
      return (
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-3.5 right-3.5 text-white/65 transition-transform duration-700 ease-out group-hover:-translate-y-0.5 sm:bottom-4 sm:right-4"
        >
          <svg
            viewBox="0 0 112 80"
            className="h-auto w-[6rem] sm:w-[6.75rem]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M10 64H102" opacity="0.45" />
            <rect
              x="18"
              y="48"
              width="10"
              height="16"
              rx="2"
              fill="currentColor"
              fillOpacity="0.1"
              className="motif-grow"
            />
            <rect
              x="36"
              y="40"
              width="10"
              height="24"
              rx="2"
              fill="currentColor"
              fillOpacity="0.1"
              className="motif-grow"
              style={{ transitionDelay: "45ms" }}
            />
            <rect
              x="54"
              y="30"
              width="10"
              height="34"
              rx="2"
              fill="currentColor"
              fillOpacity="0.1"
              className="motif-grow"
              style={{ transitionDelay: "90ms" }}
            />
            <rect
              x="72"
              y="20"
              width="10"
              height="44"
              rx="2"
              fill="currentColor"
              fillOpacity="0.1"
              className="motif-grow"
              style={{ transitionDelay: "135ms" }}
            />
            <path
              pathLength={1}
              stroke="currentColor"
              className="motif-draw text-cyana-300"
              d="M16 46L42 34L60 40L94 14"
            />
            <path
              pathLength={1}
              stroke="currentColor"
              className="motif-draw text-cyana-300"
              style={{ transitionDelay: "160ms" }}
              d="M84 14H94V24"
            />
          </svg>
        </div>
      );
    default:
      return null;
  }
}

function ServiceCard({
  service,
  focusable = true,
  index = 0,
  animated = false,
}: {
  service: ServiceEntry;
  focusable?: boolean;
  index?: number;
  animated?: boolean;
}) {
  const Icon = service.icon;

  const card = (
    <Link
      href={service.href}
      tabIndex={focusable ? undefined : -1}
      className="group relative isolate flex h-full w-full flex-col rounded-[1.5rem] transition-transform duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:-translate-y-1.5 focus-visible:-translate-y-1.5 focus-visible:!rounded-[1.5rem] focus-visible:outline-none"
    >
      {/* Offset plate — a crisp printed-layer detail that separates gently on hover */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 translate-x-[5px] translate-y-[5px] rounded-[1.5rem] border border-accent-line/80 bg-accent-soft transition-[transform,border-color] duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:translate-x-[8px] group-hover:translate-y-[8px] group-hover:border-accent/30"
      />

      <div className="relative flex flex-1 flex-col overflow-hidden rounded-[1.5rem] border border-hairline/[0.09] bg-raised shadow-sm transition-[border-color,box-shadow] duration-500 ease-out group-hover:border-accent/40 group-hover:shadow-lg">
        {/* Visual — the accent gradient stays behind as the image loading canvas */}
        <div
          className={cn("relative aspect-[16/10] overflow-hidden bg-gradient-to-br", service.accent)}
        >
          <Image
            src={service.image.src}
            alt={service.image.alt}
            fill
            draggable={false}
            sizes="(min-width: 1280px) 324px, (min-width: 640px) 300px, 272px"
            style={{ objectPosition: service.image.position ?? "50% 50%" }}
            className="object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] will-change-transform group-hover:scale-[1.055]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/65 via-navy-950/10 to-transparent"
          />

          {/* Index stamp */}
          <span
            aria-hidden
            className="absolute left-4 top-4 inline-flex items-center rounded-[0.6rem] border border-hairline/10 bg-raised/95 px-2.5 py-1.5 font-display text-[0.6875rem] font-semibold leading-none tracking-[0.12em] text-strong shadow-sm transition-transform duration-500 ease-out group-hover:-translate-y-0.5"
          >
            {service.index}
          </span>

          {/* Discipline icon */}
          <span
            aria-hidden
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-navy-950/55 text-white shadow-sm transition-all duration-500 ease-out group-hover:scale-105 group-hover:border-brand group-hover:bg-brand group-hover:text-on-brand"
          >
            <Icon className="h-[18px] w-[18px]" />
          </span>

          <DisciplineMotif slug={service.slug} />
        </div>

        {/* Copy + action */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <span
              aria-hidden
              className={cn(
                "h-[2px] w-4 rounded-full bg-gradient-to-r transition-[width] duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:w-7",
                service.accent,
              )}
            />
            <span className="type-eyebrow text-[0.6875rem] text-ink transition-colors duration-300 group-hover:text-accent">
              {service.discipline}
            </span>
          </div>

          <h3 className="relative mt-2.5 w-fit type-h4 text-strong transition-colors duration-300 group-hover:text-accent">
            {service.cardTitle}
            <span
              aria-hidden
              className="absolute -bottom-1 left-0 h-[1.5px] w-full origin-left scale-x-0 rounded-full bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-x-100"
            />
          </h3>

          <p className="mt-2.5 line-clamp-2 min-h-[2.85rem] type-small text-ink">
            {service.description}
          </p>

          <div className="mt-auto pt-5">
            <div className="relative flex items-center justify-between gap-3 border-t border-hairline/[0.08] pt-4">
              <span
                aria-hidden
                className={cn(
                  "absolute left-0 top-[-1px] h-px w-full origin-left scale-x-0 bg-gradient-to-r transition-transform duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-x-100",
                  service.accent,
                )}
              />
              <span className="inline-flex items-center gap-2 type-btn text-accent">
                Explore {service.shortTitle}
                <ArrowRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
                />
              </span>
              <span
                aria-hidden
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface text-strong shadow-sm transition-all duration-300 group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-on-primary"
              >
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );

  return (
    <li className="flex w-[272px] shrink-0 items-stretch sm:w-[300px] xl:w-[324px]">
      {animated ? (
        <CardEntrance delay={index * 0.06} className="flex h-full w-full">
          {card}
        </CardEntrance>
      ) : (
        card
      )}
    </li>
  );
}

export default function ServicesCarousel({ className }: { className?: string }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    const group = groupRef.current;
    if (!scroller || !group) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let segment = group.offsetWidth || 1;
    let rafId = 0;
    let lastTime = 0;
    let inView = true;
    let hovered = false;
    let focused = false;
    let touching = false;
    let resumeAt = 0;

    const measure = () => {
      segment = group.offsetWidth || 1;
    };

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = lastTime ? Math.min(now - lastTime, 64) : 0;
      lastTime = now;
      if (dt === 0) return;
      if (reduceQuery.matches || !inView || hovered || focused || touching || now < resumeAt) return;

      const max = scroller.scrollWidth - scroller.clientWidth;
      // Track narrower than two full sets → nothing to loop; leave it static.
      if (max < segment) return;

      let next = scroller.scrollLeft + (AUTO_SCROLL_SPEED * dt) / 1000;
      // End of the last copy → jump back exactly one copy width, onto the
      // identical frame, so the loop is seamless in both directions.
      if (next >= max) next -= segment;
      scroller.scrollLeft = next;
    };

    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType !== "touch") hovered = true;
    };
    const onPointerLeave = (e: PointerEvent) => {
      if (e.pointerType !== "touch") hovered = false;
    };
    const onFocusIn = () => {
      focused = true;
    };
    const onFocusOut = (e: FocusEvent) => {
      if (!scroller.contains(e.relatedTarget as Node | null)) focused = false;
    };
    const onTouchStart = () => {
      touching = true;
    };
    const onTouchEnd = () => {
      touching = false;
      resumeAt = performance.now() + RESUME_DELAY;
    };
    const onWheel = () => {
      // Trackpad / shift-wheel manual scrolling — give the user room to scroll.
      resumeAt = performance.now() + RESUME_DELAY;
    };

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(group);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(scroller);

    scroller.addEventListener("pointerenter", onPointerEnter);
    scroller.addEventListener("pointerleave", onPointerLeave);
    scroller.addEventListener("focusin", onFocusIn);
    scroller.addEventListener("focusout", onFocusOut);
    scroller.addEventListener("touchstart", onTouchStart, { passive: true });
    scroller.addEventListener("touchend", onTouchEnd, { passive: true });
    scroller.addEventListener("touchcancel", onTouchEnd, { passive: true });
    scroller.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("resize", measure);

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      scroller.removeEventListener("pointerenter", onPointerEnter);
      scroller.removeEventListener("pointerleave", onPointerLeave);
      scroller.removeEventListener("focusin", onFocusIn);
      scroller.removeEventListener("focusout", onFocusOut);
      scroller.removeEventListener("touchstart", onTouchStart);
      scroller.removeEventListener("touchend", onTouchEnd);
      scroller.removeEventListener("touchcancel", onTouchEnd);
      scroller.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div className={cn("relative", className)}>
      <div
        ref={scrollerRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Devronic services — automatically scrolling row; hover, touch or scroll to pause and browse"
        tabIndex={0}
        className="carousel-scroll relative flex w-full overflow-x-auto overscroll-x-contain py-4 pl-5 focus-visible:outline-none md:pl-6 min-[1360px]:pl-[calc((100vw-1360px)/2+1.5rem)]"
      >
        {Array.from({ length: COPIES }, (_, copy) => {
          const isPrimary = copy === 0;
          return (
            <ul
              key={copy}
              ref={copy === 0 ? groupRef : undefined}
              aria-hidden={isPrimary ? undefined : true}
              className={cn(
                "flex shrink-0 items-stretch gap-5 pr-5",
                !isPrimary && "motion-reduce:hidden",
              )}
            >
              {services.map((service, index) => (
                <ServiceCard
                  key={service.slug}
                  service={service}
                  index={index}
                  animated={isPrimary}
                  focusable={isPrimary}
                />
              ))}
            </ul>
          );
        })}
      </div>

      {/* Edge fades — blend the moving track into the section surface */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-mist via-mist/60 to-transparent sm:w-8 lg:w-16"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-5 bg-gradient-to-l from-mist via-mist/60 to-transparent sm:w-8 lg:w-16"
      />
    </div>
  );
}
