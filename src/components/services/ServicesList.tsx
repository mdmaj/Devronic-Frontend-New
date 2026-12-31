import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ServicesCarousel from "@/components/services/ServicesCarousel";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

/**
 * Services section. On Home (preview) the six disciplines sit in a single
 * auto-sliding horizontal carousel; on /services they keep the editorial
 * staggered grid.
 */
export default function ServicesList({ preview = false }: { preview?: boolean }) {
  return (
    <section
      id="services"
      className={cn(
        "relative overflow-hidden bg-mist",
        preview ? "pb-14 pt-14 sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-20" : "py-14 sm:py-16 lg:py-20",
      )}
    >
      <div className="container relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow>01 — What we do</Eyebrow>
            <h2 className="mt-5 font-display text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[0.98] tracking-tight text-navy-900">
              {preview ? (
                <>Six disciplines.
                  <span className="block bg-gradient-to-r from-royal-600 to-cyana-500 bg-clip-text text-transparent">One standard.</span>
                </>
              ) : (
                <>Our <span className="bg-gradient-to-r from-royal-600 to-cyana-500 bg-clip-text text-transparent">Services</span></>
              )}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-ink">
              Comprehensive digital solutions engineered to transform your vision into reality.
            </p>
            <p aria-hidden className="mt-4 font-display text-sm font-semibold tracking-[0.3em] text-navy-500">( 06 )</p>
          </Reveal>
        </div>

        {!preview && (
          <div className="mt-12 grid gap-x-14 gap-y-12 lg:grid-cols-2 lg:gap-y-8 lg:pb-20">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.slug} delay={0.05 * (i % 2)} className={cn(i % 2 === 1 && "lg:translate-y-20")}>
                  <article>
                    <Link href={s.href} className="group block rounded-[1.75rem] focus-visible:outline-none">
                      {/* Editorial photo tile — accent gradient stays behind as the loading canvas */}
                      <div className={cn("relative aspect-[16/10] overflow-hidden rounded-[1.75rem] bg-gradient-to-br shadow-md transition-shadow duration-500 group-hover:shadow-xl", s.accent)}>
                        <Image
                          src={s.image.src}
                          alt={s.image.alt}
                          fill
                          sizes="(min-width: 1360px) 628px, (min-width: 1024px) calc((100vw - 104px) / 2), calc(100vw - 40px)"
                          style={{ objectPosition: s.image.position ?? "50% 50%" }}
                          className="object-cover transition-transform duration-[900ms] ease-out will-change-transform group-hover:scale-[1.05]"
                        />
                        {/* Soft navy scrim keeps the label legible without tinting the photo */}
                        <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/15 to-transparent" />

                        <span aria-hidden className="absolute left-5 top-5 inline-flex items-center rounded-full bg-white/90 px-3.5 py-1.5 font-display text-sm font-semibold tracking-widest text-navy-900 shadow-sm backdrop-blur-md">
                          {s.index}
                        </span>
                        <span aria-hidden className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-navy-900/60 text-white shadow-sm backdrop-blur-md transition-transform duration-500 group-hover:scale-110">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="absolute bottom-5 left-5 right-5 flex items-center gap-2.5 font-display text-xl font-semibold tracking-tight text-white transition-transform duration-500 ease-out group-hover:translate-x-1 sm:text-2xl">
                          <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyana-300" />
                          {s.shortTitle}
                        </span>
                      </div>

                      <div className="mt-7 flex items-start justify-between gap-6">
                        <div>
                          <h3 className="font-display text-3xl font-semibold tracking-tight text-navy-900 transition-colors group-hover:text-royal-700">
                            {s.title}
                          </h3>
                          <p className="mt-2.5 max-w-md leading-relaxed text-ink">{s.description}</p>
                        </div>
                        <span aria-hidden className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-navy-200 bg-white text-navy-800 shadow-sm transition-all duration-300 group-hover:rotate-45 group-hover:border-navy-800 group-hover:bg-navy-800 group-hover:text-white">
                          <ArrowUpRight className="h-5 w-5" />
                        </span>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-royal-700">
                        Explore {s.shortTitle}
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden />
                      </span>
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>

      {preview && (
        <>
          <Reveal className="relative mt-10 lg:mt-14">
            <ServicesCarousel />
          </Reveal>
          <div className="container relative mt-6 lg:mt-8">
            <Reveal className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
              <Link href="/services" className="group inline-flex items-center gap-2 rounded-full border border-navy-200 bg-white px-7 py-3.5 font-semibold text-navy-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-royal-600 hover:text-royal-700">
                View all services <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
              <p className="inline-flex items-center gap-2.5 text-sm font-medium text-muted">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-cyana-500" />
                <span className="hidden sm:inline">Hover to pause ·</span> Swipe or scroll to explore
              </p>
            </Reveal>
          </div>
        </>
      )}
    </section>
  );
}
