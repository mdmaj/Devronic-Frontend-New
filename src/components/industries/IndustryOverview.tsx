import { CheckCircle2 } from "lucide-react";
import { Eyebrow } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import type { IndustryCaseStudy } from "@/types";

export default function IndustryOverview({ study }: { study: IndustryCaseStudy }) {
  return (
    <section id="overview" className="bg-canvas py-14 sm:py-16 lg:py-20">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>Industry overview</Eyebrow>
              <h2 className="mt-5 max-w-2xl type-h2 text-strong">{study.overviewTitle}</h2>
            </Reveal>
            <div className="mt-7 space-y-5">
              {study.overview.map((paragraph, index) => (
                <Reveal key={paragraph} delay={Math.min(index * 0.06, 0.12)}>
                  <p
                    className={
                      index === 0 ? "max-w-2xl type-lead text-ink" : "max-w-2xl type-body text-ink"
                    }
                  >
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1} className="lg:col-span-5">
            <aside className="rounded-[1.5rem] border border-line bg-mist p-6 shadow-sm sm:p-8 lg:sticky lg:top-32">
              <p className="type-eyebrow text-accent">At a glance</p>
              <dl className="mt-5 divide-y divide-line">
                <div className="flex items-start justify-between gap-6 py-3">
                  <dt className="type-small text-muted">Industry</dt>
                  <dd className="type-small font-semibold text-strong">{study.name}</dd>
                </div>
                <div className="flex items-start justify-between gap-6 py-3">
                  <dt className="type-small text-muted">Index</dt>
                  <dd className="font-display type-small font-semibold text-strong">
                    {study.index} / 04
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-6 py-3">
                  <dt className="type-small text-muted">Evidence base</dt>
                  <dd className="max-w-[11rem] text-right type-small font-semibold text-strong">
                    {study.proof.label}
                  </dd>
                </div>
              </dl>

              <p className="mt-6 type-eyebrow text-muted">Where we focus</p>
              <ul className="mt-3 space-y-2.5">
                {study.focus.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 type-body text-strong">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
