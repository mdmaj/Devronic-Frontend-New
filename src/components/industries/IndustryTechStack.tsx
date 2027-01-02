import { Eyebrow } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import type { IndustryCaseStudy } from "@/types";

/**
 * Rendered only when verified project information supports a named stack.
 * Industries without verified project technologies do not show invented tools.
 */
export default function IndustryTechStack({ study }: { study: IndustryCaseStudy }) {
  if (!study.techStack) return null;

  return (
    <section id="tech-stack" className="bg-canvas py-14 sm:py-16 lg:py-20">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Eyebrow>Technology stack</Eyebrow>
            <h2 className="mt-5 max-w-xl type-h2 text-strong">
              Technologies from our verified project work.
            </h2>
            <p className="mt-5 max-w-md type-lead text-ink">{study.techStack.note}</p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-[1.5rem] border border-line bg-mist p-6 shadow-sm sm:p-8">
              <p className="type-eyebrow text-accent">Verified project technologies</p>
              <ul className="mt-5 flex flex-wrap gap-2.5" aria-label="Technologies used in verified projects">
                {study.techStack.technologies.map((technology) => (
                  <li
                    key={technology}
                    className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-4 py-2 type-btn text-strong shadow-sm"
                  >
                    <span
                      aria-hidden
                      className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-accent to-highlight"
                    />
                    {technology}
                  </li>
                ))}
              </ul>
              <p className="mt-5 type-small text-muted">
                Sourced from the project descriptions published in our verified project work.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
