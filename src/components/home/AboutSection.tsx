import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ScrollRevealText from "@/components/ui/ScrollRevealText";
import ParallaxImage from "@/components/ui/ParallaxImage";
import { aboutCopy } from "@/data/site";

export default function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-20">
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

        <div className="mt-10 grid items-center gap-8 sm:mt-12 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          {/* Primary visual */}
          <Reveal className="relative lg:col-span-4">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-4 top-10 h-[70%] rounded-[2.5rem] bg-[radial-gradient(ellipse_at_center,rgba(10,132,255,0.16),rgba(6,182,212,0.08)_48%,transparent_74%)] blur-2xl"
            />
            <figure className="group relative z-10 overflow-hidden rounded-[1.75rem] border border-navy-800/10 bg-navy-950 shadow-[0_32px_80px_-36px_rgba(7,24,47,0.55)] sm:rounded-[2rem]">
              <ParallaxImage
                src="/assets/unused/ai-ml-solutions-watermarked.avif"
                alt="Futuristic AI interface with a humanoid robot and holographic data displays, representing Devronic's intelligent software engineering"
                className="relative aspect-[4/3] w-full overflow-hidden"
                imgClassName="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/5 to-transparent"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/10 sm:rounded-[2rem]"
              />
              <figcaption className="absolute bottom-4 left-4 flex max-w-[calc(100%-2rem)] items-center gap-3 rounded-full border border-white/10 bg-navy-900/80 py-2.5 pl-3 pr-5 text-xs font-semibold text-white shadow-lg backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-0.5 sm:bottom-5 sm:left-5 sm:text-sm">
                <span aria-hidden className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-royal-500 to-cyana-500 font-display text-xs font-bold">
                  D
                </span>
                {aboutCopy.imageCaption}
              </figcaption>
            </figure>
          </Reveal>

          {/* Supporting statement */}
          <div className="lg:col-span-8">
            <Reveal>
              <p className="font-semibold uppercase tracking-[0.2em] text-muted [font-size:0.72rem]">
                {aboutCopy.subline}
              </p>
            </Reveal>
            <ScrollRevealText
              text={aboutCopy.paragraph}
              className="mt-6 text-xl font-medium leading-relaxed text-navy-900 lg:text-[1.35rem] lg:leading-[1.65]"
            />
            <Reveal delay={0.1} className="mt-8">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 font-semibold text-royal-700 underline-offset-4 hover:underline"
              >
                More about us
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </Reveal>

          </div>
        </div>
      </div>
    </section>
  );
}
