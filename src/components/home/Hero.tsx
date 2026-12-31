import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";

const marqueeWords = ["Web Development", "Mobile Apps", "AI & ML Solutions", "UI/UX Design", "Graphic Design", "Digital Marketing & SEO"];

/** Entrance timing — pure CSS, disabled under prefers-reduced-motion. */
const lineDelay = (i: number) => ({ animationDelay: `${0.12 + i * 0.12}s` });
const fadeDelay = (i: number) => ({ animationDelay: `${0.55 + i * 0.12}s` });

export default function Hero() {
  return (
    <section className="relative flex flex-col overflow-hidden bg-[linear-gradient(180deg,#F7FAFD_0%,#EEF4FB_52%,#FFFFFF_100%)]">
      {/* Vertical hairline grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1360px] grid-cols-4 px-6 md:grid lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="border-l border-navy-800/[0.05] last:border-r" />
        ))}
      </div>
      {/* Cyan wash accent, top right */}
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(10,132,255,0.16),rgba(6,182,212,0.05)_55%,transparent_70%)]" />
      {/* Royal wash accent, lower left */}
      <div aria-hidden className="pointer-events-none absolute -bottom-48 -left-40 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(15,78,216,0.10),rgba(6,182,212,0.04)_55%,transparent_70%)]" />

      <div className="container relative z-10 flex flex-1 flex-col pb-8 pt-28 sm:pt-32 lg:pb-10 lg:pt-32">
        <p
          style={fadeDelay(0)}
          className="flex animate-hero-fade items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-royal-600 motion-reduce:animate-none"
        >
          <span aria-hidden className="h-px w-10 shrink-0 bg-gradient-to-r from-royal-600 to-cyana-500" />
          {site.legalName} — Software Engineering &amp; Digital Innovation
        </p>

        <div className="mt-7 grid gap-8 sm:mt-9 lg:mt-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <h1 className="font-display font-semibold uppercase leading-[0.88] tracking-[-0.02em] text-navy-900 lg:col-span-7">
            {[
              <span key="l1" className="block text-[clamp(3.05rem,12.2vw,10.25rem)] lg:text-[clamp(3.75rem,6.8vw,7rem)]">Digital</span>,
              <span key="l2" className="block bg-gradient-to-r from-royal-600 via-electric-500 to-cyana-500 bg-clip-text text-[clamp(3.05rem,12.2vw,10.25rem)] text-transparent lg:text-[clamp(3.75rem,6.8vw,7rem)]">Products,</span>,
              <span key="l3" className="block text-[clamp(3.05rem,12.2vw,10.25rem)] lg:text-[clamp(3.75rem,6.8vw,7rem)]">
                <span className="text-outline-navy">Engineered</span>
                <span className="text-cyana-500">.</span>
              </span>,
            ].map((node, i) => (
              <span key={i} className="block overflow-hidden pb-[0.08em]">
                <span className="block animate-hero-line motion-reduce:animate-none" style={lineDelay(i)}>
                  {node}
                </span>
              </span>
            ))}
          </h1>

          {/* Supporting copy + primary actions */}
          <div className="flex flex-col gap-8 border-t border-navy-800/10 pt-7 lg:col-span-4 lg:border-t-0 lg:pt-0">
            <p
              style={fadeDelay(1)}
              className="max-w-xl animate-hero-fade text-lg leading-relaxed text-ink motion-reduce:animate-none sm:text-xl"
            >
              {site.legalName} designs and develops websites, mobile apps and AI-driven
              solutions that turn ideas into intelligent software.
            </p>
            <div
              style={fadeDelay(2)}
              className="flex animate-hero-fade flex-col items-stretch gap-5 motion-reduce:animate-none sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7 lg:flex-col lg:items-start lg:gap-5"
            >
              <Link
                href="/contact"
                className="group inline-flex h-16 w-full items-center justify-between gap-4 whitespace-nowrap rounded-full bg-navy-800 py-2 pl-8 pr-2 text-base font-semibold text-white shadow-[0_18px_40px_-14px_rgba(7,24,47,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-royal-700 sm:w-auto sm:justify-start sm:pl-9 sm:pr-2.5 sm:text-lg"
              >
                Start a project
                <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowRight className="h-5 w-5" />
                </span>
              </Link>
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 self-start whitespace-nowrap text-base font-semibold text-navy-800 underline decoration-cyana-500 decoration-2 underline-offset-8 transition-colors hover:text-royal-700 sm:self-auto sm:text-lg lg:self-start"
              >
                Explore our services
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </Link>
            </div>
          </div>
        </div>

        <div aria-hidden className="min-h-[1.5rem] flex-1" />

        {/* Meta row */}
        <div
          style={fadeDelay(3)}
          className="flex animate-hero-fade flex-wrap items-center gap-x-10 gap-y-3 border-t border-navy-800/10 pt-5 text-sm font-medium text-muted motion-reduce:animate-none"
        >
          <span className="inline-flex items-center gap-2">
            <ArrowDown className="h-4 w-4 animate-bounce text-royal-600 motion-reduce:animate-none" aria-hidden />
            Scroll to explore
          </span>
          
          <span aria-hidden className="hidden h-4 w-px bg-navy-800/15 sm:block" />
          <span className="text-xs uppercase tracking-[0.16em] text-navy-600 sm:text-sm sm:tracking-[0.18em]">Design · Develop · Deploy · Disrupt</span>
        </div>
      </div>

      {/* Vertical brand text */}
      <p aria-hidden className="absolute right-5 top-1/2 z-10 hidden -translate-y-1/2 rotate-90 text-[0.65rem] font-semibold uppercase tracking-[0.4em] text-navy-400 xl:block">
        {site.legalName} — Nagpur, India
      </p>

      {/* Giant ghost wordmark */}
      <p aria-hidden className="pointer-events-none absolute -bottom-[4vw] left-0 z-0 select-none whitespace-nowrap font-display text-[17vw] font-bold uppercase leading-none text-navy-800/[0.045]">
        Devronic
      </p>

      {/* Marquee strip */}
      <div className="relative z-10 overflow-hidden border-y border-navy-800/10 bg-white/70 py-4 backdrop-blur-sm">
        <div className="flex w-max animate-marquee gap-0 whitespace-nowrap motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <span key={copy} aria-hidden={copy === 1} className="flex items-center">
              {marqueeWords.map((w) => (
                <span key={w} className="flex items-center font-display text-sm font-semibold uppercase tracking-[0.2em] text-navy-700">
                  <span className="px-6">{w}</span>
                  <span aria-hidden className="text-cyana-500">✦</span>
                </span>
              ))}
            </span>
          ))}
        </div>
        <span className="sr-only">Web Development, Mobile Apps, AI and ML Solutions, UI/UX Design, Graphic Design, Digital Marketing and SEO</span>
      </div>
    </section>
  );
}
