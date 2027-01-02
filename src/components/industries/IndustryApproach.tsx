import { CheckCircle2 } from "lucide-react";
import { Eyebrow } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { processSteps } from "@/data/content";
import type { IndustryCaseStudy } from "@/types";

export default function IndustryApproach({ study }: { study: IndustryCaseStudy }) {
  return (
    <section
      id="approach"
      className="border-t border-hairline/10 bg-mist py-14 sm:py-16 lg:py-20"
    >
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <Reveal className="lg:col-span-6">
            <Eyebrow>Development approach</Eyebrow>
            <h2 className="mt-5 max-w-xl type-h2 text-strong">
              A structured path from discovery to support.
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6">
            <p className="max-w-xl type-lead text-ink">{study.approach.intro}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {study.approach.emphasis.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 type-meta font-semibold text-strong"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-accent" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {processSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.title} delay={Math.min(index * 0.05, 0.15)}>
                <li className="h-full">
                  <article className="group flex h-full flex-col rounded-[1.5rem] border border-line bg-raised p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-md">
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent transition-colors duration-300 group-hover:bg-brand group-hover:text-on-brand">
                        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                      </span>
                      <span className="font-display text-xl font-bold leading-none text-outline-navy" aria-hidden>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-5 type-h4 text-strong transition-colors group-hover:text-accent">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 type-small text-ink">{step.description}</p>
                    <ul className="mt-4 space-y-1.5 border-t border-line pt-4">
                      {step.deliverables.map((deliverable) => (
                        <li
                          key={deliverable.label}
                          className="flex items-start gap-2 type-small text-muted"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden />
                          {deliverable.label}
                        </li>
                      ))}
                    </ul>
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
