import { Check } from "lucide-react";
import { Eyebrow } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import type { IndustryCaseStudy } from "@/types";

export default function IndustrySolutions({ study }: { study: IndustryCaseStudy }) {
  return (
    <section id="solutions" className="bg-canvas py-14 sm:py-16 lg:py-20">
      <div className="container">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Proposed technology solutions</Eyebrow>
            <h2 className="mt-5 max-w-2xl type-h2 text-strong">
              How we would approach your {study.name} product.
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="max-w-md type-body text-ink">{study.solutionsNote}</p>
          </Reveal>
        </div>

        <ol className="mt-10 space-y-4 lg:mt-12">
          {study.solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <Reveal key={solution.title} delay={Math.min(index * 0.05, 0.15)}>
                <li>
                  <article className="group grid gap-6 rounded-[1.5rem] border border-line bg-surface p-6 shadow-sm transition-all duration-300 hover:border-accent/40 hover:shadow-md sm:p-8 lg:grid-cols-12 lg:items-start lg:gap-8">
                    <div className="flex items-start gap-4 sm:gap-5 lg:col-span-6">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent transition-colors duration-300 group-hover:bg-brand group-hover:text-on-brand">
                        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                      </span>
                      <div className="min-w-0">
                        <span className="type-eyebrow text-muted">
                          Solution {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3 className="mt-1.5 type-h4 text-strong transition-colors group-hover:text-accent">
                          {solution.title}
                        </h3>
                        <p className="mt-2.5 type-body text-ink">{solution.description}</p>
                      </div>
                    </div>

                    <div className="lg:col-span-6 lg:border-l lg:border-line lg:pl-8">
                      <p className="type-eyebrow text-accent">Potential building blocks</p>
                      <ul className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                        {solution.deliverables.map((deliverable) => (
                          <li key={deliverable} className="flex items-start gap-2.5 type-small text-strong">
                            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent" aria-hidden>
                              <Check className="h-2.5 w-2.5" strokeWidth={3} />
                            </span>
                            {deliverable}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
