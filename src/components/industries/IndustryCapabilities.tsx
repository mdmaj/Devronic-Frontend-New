import { Eyebrow } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import type { IndustryCaseStudy } from "@/types";
import { cn } from "@/lib/utils";

export default function IndustryCapabilities({ study }: { study: IndustryCaseStudy }) {
  return (
    <section id="capabilities" className="relative overflow-hidden bg-mist py-14 sm:py-16 lg:py-20">
      <div className="container relative">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Features and capabilities</Eyebrow>
            <h2 className="mt-5 max-w-2xl type-h2 text-strong">
              Building blocks for a {study.name} platform.
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="max-w-md type-lead text-ink">
              The capabilities we would bring together depending on your users, workflows and
              product stage.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {study.capabilities.map((capability, index) => {
            const Icon = capability.icon;
            const featured = index === 0;
            return (
              <Reveal
                key={capability.title}
                delay={Math.min(index * 0.04, 0.16)}
                className={cn(featured && "sm:col-span-2 lg:col-span-1")}
              >
                <article
                  className={cn(
                    "group relative h-full overflow-hidden rounded-[1.5rem] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-7",
                    featured
                      ? "border border-white/10 bg-gradient-to-br from-navy-950 via-navy-900 to-royal-700 text-white shadow-figure"
                      : "border border-line bg-raised",
                  )}
                >
                  {featured && (
                    <>
                      <div
                        aria-hidden
                        className="dot-grid-on-dark pointer-events-none absolute inset-0 opacity-50"
                      />
                      <div
                        aria-hidden
                        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-glow-hero-cyan"
                      />
                    </>
                  )}
                  <div className="relative">
                    <span
                      className={cn(
                        "flex h-12 w-12 items-center justify-center rounded-2xl",
                        featured
                          ? "bg-white/10 text-cyana-300"
                          : "bg-accent-soft text-accent transition-colors duration-300 group-hover:bg-brand group-hover:text-on-brand",
                      )}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                    </span>
                    <h3
                      className={cn(
                        "mt-5 type-h4",
                        featured ? "text-white" : "text-strong transition-colors group-hover:text-accent",
                      )}
                    >
                      {capability.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-2.5 type-body",
                        featured ? "text-navy-100" : "text-ink",
                      )}
                    >
                      {capability.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
