"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { services, type ServiceEntry } from "@/data/services";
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

function ServiceCard({ service, focusable = true }: { service: ServiceEntry; focusable?: boolean }) {
  const Icon = service.icon;

  return (
    <li className="flex w-[272px] shrink-0 items-stretch sm:w-[300px] xl:w-[324px]">
      <Link
        href={service.href}
        tabIndex={focusable ? undefined : -1}
        className="group relative flex h-full w-full flex-col overflow-hidden rounded-[1.5rem] border border-navy-800/[0.08] bg-white shadow-sm transition-[transform,box-shadow,border-color] duration-500 ease-out hover:-translate-y-1.5 hover:border-royal-300 hover:shadow-lg focus-visible:-translate-y-1.5 focus-visible:border-royal-400"
      >
        {/* Visual — the accent gradient stays behind as the image loading canvas */}
        <div className={cn("relative aspect-[16/10] overflow-hidden bg-gradient-to-br", service.accent)}>
          <Image
            src={service.image.src}
            alt={service.image.alt}
            fill
            draggable={false}
            sizes="(min-width: 1280px) 324px, (min-width: 640px) 300px, 272px"
            style={{ objectPosition: service.image.position ?? "50% 50%" }}
            className="object-cover transition-transform duration-[900ms] ease-out will-change-transform group-hover:scale-[1.06]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/55 via-navy-950/5 to-transparent"
          />
          <span
            aria-hidden
            className="absolute left-4 top-4 inline-flex items-center rounded-full bg-white/90 px-3 py-1 font-display text-xs font-semibold tracking-widest text-navy-900 shadow-sm backdrop-blur-md"
          >
            {service.index}
          </span>
          <span
            aria-hidden
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-navy-900/55 text-white shadow-sm backdrop-blur-md transition-transform duration-500 group-hover:scale-110"
          >
            <Icon className="h-[18px] w-[18px]" />
          </span>
        </div>

        {/* Copy + action */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <h3 className="font-display text-xl font-semibold leading-snug tracking-tight text-navy-900 transition-colors duration-300 group-hover:text-royal-700">
            {service.cardTitle}
          </h3>
          <p className="mt-2 line-clamp-2 min-h-[2.85rem] text-sm leading-relaxed text-ink">
            {service.description}
          </p>
          <span
            aria-hidden
            className="mt-5 flex items-center justify-between border-t border-navy-800/[0.07] pt-4"
          >
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-royal-700">
              Explore {service.shortTitle}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-navy-200 bg-white text-navy-800 shadow-sm transition-all duration-300 group-hover:rotate-45 group-hover:border-navy-800 group-hover:bg-navy-800 group-hover:text-white">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </span>
        </div>
      </Link>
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
        className="carousel-scroll relative flex w-full overflow-x-auto overscroll-x-contain pl-5 focus-visible:outline-none md:pl-6 min-[1360px]:pl-[calc((100vw-1360px)/2+1.5rem)]"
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
              {services.map((service) => (
                <ServiceCard key={service.slug} service={service} focusable={isPrimary} />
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
