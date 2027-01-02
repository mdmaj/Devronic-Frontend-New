import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { industries } from "@/data/industries";
import { getService } from "@/data/services";
import type { IndustryCaseStudy } from "@/types";
import { cn } from "@/lib/utils";

export default function IndustryRelatedServices({ study }: { study: IndustryCaseStudy }) {
  const related = study.relatedServices
    .map((slug) => getService(slug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service));
  const otherIndustries = industries.filter((industry) => industry.slug !== study.slug);

  return (
    <section id="related-services" className="bg-mist py-14 sm:py-16 lg:py-20">
      <div className="container">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Related services</Eyebrow>
            <h2 className="mt-5 max-w-2xl type-h2 text-strong">
              Capabilities that support {study.name} products.
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="max-w-md type-lead text-ink">
              Explore the services we bring together depending on your product and stage.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {related.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.slug} delay={Math.min(index * 0.05, 0.15)}>
                <Link
                  href={service.href}
                  className="group flex h-full flex-col rounded-[1.5rem] border border-line bg-raised p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-md"
                >
                  <span
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-sm",
                      service.accent,
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="mt-5 type-h4 text-strong transition-colors group-hover:text-accent">
                    {service.title}
                  </span>
                  <span className="mt-2.5 type-small text-ink">{service.description}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 type-btn text-accent">
                    Explore{" "}
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden
                    />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-12 border-t border-hairline/10 pt-8">
          <p className="type-eyebrow text-muted">Explore other industries</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {otherIndustries.map((industry) => (
              <Link
                key={industry.slug}
                href={industry.href}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-4 py-3.5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-md"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span className="font-display type-meta font-semibold text-accent">
                    {industry.index}
                  </span>
                  <span className="truncate type-btn text-strong transition-colors group-hover:text-accent">
                    {industry.name}
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
