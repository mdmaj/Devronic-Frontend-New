import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ScrollRevealText from "@/components/ui/ScrollRevealText";
import ParallaxImage from "@/components/ui/ParallaxImage";
import { aboutCopy } from "@/data/site";
import { services } from "@/data/services";

export default function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-28 lg:py-40">
      <p aria-hidden className="pointer-events-none absolute -top-6 right-0 select-none font-display text-[16vw] font-bold uppercase leading-none text-navy-800/[0.04]">
        About
      </p>
      <div className="container relative">
        <Reveal>
          <Eyebrow>About Devronic</Eyebrow>
        </Reveal>

        {/* Editorial statement */}
        <h2 className="mt-8 max-w-5xl font-display text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[1.04] tracking-tight text-navy-900">
          Ideas become{" "}
          <span className="bg-gradient-to-r from-royal-600 via-electric-500 to-cyana-500 bg-clip-text text-transparent">
            intelligent software.
          </span>
        </h2>

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Parallax visual */}
          <Reveal className="lg:col-span-7">
            <figure className="group relative overflow-hidden rounded-[2rem] border border-line shadow-lg">
              <ParallaxImage
                src="/images/about-visual.svg"
                alt="Abstract visual representing Devronic's software design and engineering work"
                className="relative aspect-[4/3] w-full overflow-hidden"
              />
              <figcaption className="absolute bottom-5 left-5 flex items-center gap-3 rounded-full bg-navy-800/90 py-2.5 pl-3 pr-5 text-sm font-semibold text-white backdrop-blur">
                <span aria-hidden className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-royal-500 to-cyana-500 font-display text-xs font-bold">
                  D
                </span>
                {aboutCopy.imageCaption}
              </figcaption>
            </figure>
          </Reveal>

          {/* Scroll-revealed statement + capability index */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="font-semibold uppercase tracking-[0.2em] text-muted [font-size:0.72rem]">
                {aboutCopy.subline}
              </p>
            </Reveal>
            <ScrollRevealText
              text={aboutCopy.paragraph}
              className="mt-6 text-xl font-medium leading-relaxed text-navy-900 lg:text-[1.35rem] lg:leading-[1.65]"
            />
            <Reveal delay={0.1} className="mt-10">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 font-semibold text-royal-700 underline-offset-4 hover:underline"
              >
                More about us
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </Reveal>

            <Reveal delay={0.15} className="mt-12 border-t border-line pt-8">
              <p aria-hidden className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-muted">What we do</p>
              <ul className="mt-4 space-y-1">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={s.href} className="group flex items-center justify-between rounded-lg px-2 py-2 font-display text-lg font-medium text-navy-800 transition-colors hover:bg-mist hover:text-royal-700">
                      {s.title}
                      <ArrowUpRight className="h-4 w-4 text-cyana-600 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
