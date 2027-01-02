import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ScrollRevealText from "@/components/ui/ScrollRevealText";
import ParallaxImage from "@/components/ui/ParallaxImage";
import { aboutCopy } from "@/data/site";

export default function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-canvas py-14 sm:py-16 lg:py-20">
      <p aria-hidden className="pointer-events-none absolute -top-6 right-0 select-none font-display text-[16vw] font-bold uppercase leading-none text-ghost/[0.04]">
        About
      </p>
      <div className="container relative">
        <Reveal>
          <Eyebrow>About Devronic</Eyebrow>
        </Reveal>

        {/* Editorial statement */}
        <h2 className="mt-8 max-w-5xl type-h2 text-strong">
          Ideas become{" "}
          <span className="bg-gradient-to-r from-accent via-accent-mid to-highlight bg-clip-text text-transparent">
            intelligent software.
          </span>
        </h2>

        <div className="mt-10 grid items-center gap-8 sm:mt-12 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          {/* Primary visual */}
          <Reveal className="relative lg:col-span-4">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-4 top-10 h-[70%] rounded-[2.5rem] bg-glow-about blur-2xl"
            />
            <figure className="group relative z-10 overflow-hidden rounded-[1.75rem] border border-hairline/10 bg-navy-950 shadow-figure sm:rounded-[2rem]">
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
              <p className="type-eyebrow text-muted">
                {aboutCopy.subline}
              </p>
            </Reveal>
            <ScrollRevealText
              text={aboutCopy.paragraph}
              className="mt-6 type-body-lg font-medium text-strong"
            />
            <Reveal delay={0.1} className="mt-8">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 type-btn text-accent underline-offset-4 hover:underline"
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
