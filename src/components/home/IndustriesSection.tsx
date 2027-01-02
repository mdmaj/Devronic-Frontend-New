import { Eyebrow } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import IndustriesShowcase from "./IndustriesShowcase";

/** Home page industry overview with an editorial heading and bento card grid. */
export default function IndustriesSection() {
  return (
    <section id="industries" className="relative overflow-hidden bg-canvas py-14 sm:py-16 lg:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-mist/60 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-24 h-[28rem] w-[28rem] rounded-full bg-glow-stage opacity-70"
      />
      <p
        aria-hidden
        className="pointer-events-none absolute right-0 top-10 select-none font-display text-[15vw] font-bold uppercase leading-none text-ghost/[0.035]"
      >
        Sectors
      </p>

      <div className="container relative">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Who we build for</Eyebrow>
            <h2 className="mt-4 type-h2 text-strong">
              Industries We{" "}
              <span className="bg-gradient-to-r from-accent to-highlight bg-clip-text text-transparent">
                Serve
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="flex gap-4 lg:justify-end">
              <span
                aria-hidden
                className="hidden w-px shrink-0 bg-gradient-to-b from-accent to-transparent sm:block"
              />
              <div className="max-w-md">
                <p className="type-lead text-ink">
                  Digital products engineered around the realities of your sector — from first
                  concept to a platform built to scale.
                </p>
                <p aria-hidden className="mt-3 type-eyebrow text-muted">
                  ( 04 )
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <IndustriesShowcase />
      </div>
    </section>
  );
}
