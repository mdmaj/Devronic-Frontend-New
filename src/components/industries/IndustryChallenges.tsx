import { Eyebrow } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import type { IndustryCaseStudy } from "@/types";

export default function IndustryChallenges({ study }: { study: IndustryCaseStudy }) {
  return (
    <section id="challenges" className="relative overflow-hidden bg-mist py-14 sm:py-16 lg:py-20">
      <div className="container relative">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Common business challenges</Eyebrow>
            <h2 className="mt-5 max-w-2xl type-h2 text-strong">
              What teams in {study.name} often run into.
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="max-w-md type-lead text-ink">
              Common friction points we design around when scoping a {study.name} product.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12">
          {study.challenges.map((challenge, index) => {
            const Icon = challenge.icon;
            return (
              <Reveal key={challenge.title} delay={Math.min(index * 0.05, 0.15)}>
                <article className="group h-full rounded-[1.5rem] border border-line bg-raised p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-md sm:p-7">
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent transition-colors duration-300 group-hover:bg-brand group-hover:text-on-brand">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                    </span>
                    <span
                      aria-hidden
                      className="font-display text-2xl font-bold leading-none text-outline-navy"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 type-h4 text-strong transition-colors group-hover:text-accent">
                    {challenge.title}
                  </h3>
                  <p className="mt-2.5 type-body text-ink">{challenge.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
