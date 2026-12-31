import Link from "next/link";
import { ArrowRight, MessageSquareQuote, Quote, UserRound } from "lucide-react";
import { Eyebrow } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { testimonials } from "@/data/testimonials";

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

/**
 * Client testimonials. Renders verified entries from data/testimonials.ts when
 * present; while that list is empty it shows clearly labelled placeholder
 * cards — never invented reviews, names, companies or ratings.
 */
export default function Testimonials() {
  const hasTestimonials = testimonials.length > 0;

  return (
    <section id="testimonials" className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-20">
      <p
        aria-hidden
        className="pointer-events-none absolute -top-4 right-0 select-none font-display text-[15vw] font-bold uppercase leading-none text-navy-800/[0.035]"
      >
        Voices
      </p>
      <div className="container relative">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Reveal>
            <Eyebrow>Testimonials</Eyebrow>
            <h2 className="mt-5 font-display text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[0.98] tracking-tight text-navy-900">
              Client{" "}
              <span className="bg-gradient-to-r from-royal-600 to-cyana-500 bg-clip-text text-transparent">
                voices
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-lg leading-relaxed text-ink">
              Reviews and project experiences from the teams we build with — published
              only after they are shared and approved.
            </p>
          </Reveal>
        </div>

        {hasTestimonials ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={`${t.name}-${i}`} delay={Math.min(i * 0.08, 0.24)} className="h-full">
                <figure className="group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-line bg-mist/70 p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-royal-300 hover:bg-white hover:shadow-md">
                  <Quote className="h-8 w-8 text-royal-600/60" aria-hidden />
                  <blockquote className="mt-6 flex-1 text-lg leading-relaxed text-navy-900">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-4 border-t border-navy-800/10 pt-6">
                    <span
                      aria-hidden
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-royal-600 to-cyana-500 font-display text-sm font-semibold text-white"
                    >
                      {initials(t.name)}
                    </span>
                    <span>
                      <span className="block font-display text-base font-semibold text-navy-900">
                        {t.name}
                      </span>
                      {(t.role || t.company) && (
                        <span className="block text-sm text-muted">
                          {[t.role, t.company].filter(Boolean).join(", ")}
                        </span>
                      )}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        ) : (
          <>
            <div className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-14">
              {[0, 1, 2].map((i) => (
                <Reveal key={i} delay={i * 0.08} className="h-full">
                  <figure
                    aria-label="Testimonial placeholder — awaiting verified client feedback"
                    className="group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-dashed border-navy-200 bg-mist/50 p-8 transition-all duration-300 hover:border-navy-300 hover:bg-mist/80"
                  >
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -right-3 -top-10 select-none font-display text-[10rem] font-bold leading-none text-navy-800/[0.05]"
                    >
                      &rdquo;
                    </span>
                    <div className="relative flex items-center justify-between gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-navy-400 shadow-sm">
                        <MessageSquareQuote className="h-5 w-5" aria-hidden />
                      </span>
                      <span className="rounded-full border border-navy-200 bg-white px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted">
                        Placeholder
                      </span>
                    </div>
                    <p className="relative mt-6 flex-1 text-base leading-relaxed text-muted">
                      Verified client feedback will appear here once a review has been
                      collected and approved for publication.
                    </p>
                    <figcaption className="relative mt-8 flex items-center gap-4 border-t border-navy-800/10 pt-6">
                      <span
                        aria-hidden
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-dashed border-navy-300 bg-white text-navy-400"
                      >
                        <UserRound className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block font-display text-base font-semibold text-navy-800">
                          Client name
                        </span>
                        <span className="block text-sm text-muted">Role, Company</span>
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.15} className="mt-10">
              <div className="flex flex-col items-start justify-between gap-5 rounded-[1.5rem] border border-line bg-mist/60 px-6 py-6 sm:flex-row sm:items-center sm:px-8">
                <p className="max-w-2xl text-sm leading-relaxed text-ink sm:text-base">
                  <span className="font-semibold text-navy-900">
                    These cards are placeholders.
                  </span>{" "}
                  Verified testimonials from real clients will replace them as they are
                  collected and approved.
                </p>
                <Link
                  href="/contact"
                  className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-navy-200 bg-white px-6 py-3 text-sm font-semibold text-navy-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-royal-600 hover:text-royal-700"
                >
                  Share your experience
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </div>
            </Reveal>
          </>
        )}
      </div>
    </section>
  );
}
