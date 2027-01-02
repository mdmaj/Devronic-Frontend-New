import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  Info,
  LayoutDashboard,
  PenTool,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { Eyebrow } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import type { IndustryCaseStudy, PortfolioItem } from "@/types";

function StatusNote({
  icon: Icon,
  label,
  note,
}: {
  icon: LucideIcon;
  label: string;
  note: string;
}) {
  return (
    <Reveal className="mt-8">
      <div className="flex flex-col gap-4 rounded-[1.5rem] border border-line bg-mist p-6 shadow-sm sm:flex-row sm:items-start sm:gap-5 sm:p-7">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
          <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
        </span>
        <div>
          <p className="type-eyebrow text-accent">{label}</p>
          <p className="mt-2 max-w-3xl type-body text-ink">{note}</p>
        </div>
      </div>
    </Reveal>
  );
}

function designIcon(item: PortfolioItem): LucideIcon {
  if (item.category.toLowerCase().includes("interface")) return LayoutDashboard;
  if (item.category.toLowerCase().includes("ecommerce")) return Smartphone;
  return PenTool;
}

export default function IndustryEvidence({ study }: { study: IndustryCaseStudy }) {
  const { proof } = study;

  return (
    <section id="evidence" className="bg-canvas py-14 sm:py-16 lg:py-20">
      <div className="container">
        <Reveal>
          <Eyebrow>{proof.eyebrow}</Eyebrow>
          <h2 className="mt-5 max-w-3xl type-h2 text-strong">{proof.heading}</h2>
        </Reveal>

        {proof.kind === "capability-only" && (
          <StatusNote icon={Info} label={proof.label} note={proof.note} />
        )}

        {proof.kind === "design-work" && (
          <>
            <StatusNote icon={PenTool} label={proof.label} note={proof.note} />
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {proof.items.map((item, index) => {
                const Icon = designIcon(item);
                return (
                  <Reveal key={item.title} delay={Math.min(index * 0.06, 0.12)}>
                    <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-line bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-md">
                      <div className="relative flex aspect-[16/7] items-center justify-center overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-royal-700">
                        <div
                          aria-hidden
                          className="dot-grid-on-dark pointer-events-none absolute inset-0 opacity-50"
                        />
                        <div
                          aria-hidden
                          className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-glow-hero-cyan"
                        />
                        <Icon
                          className="relative h-14 w-14 text-cyana-300 transition-transform duration-500 group-hover:scale-110"
                          strokeWidth={1.5}
                          aria-hidden
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-6 sm:p-7">
                        <p className="type-eyebrow text-accent">{item.category}</p>
                        <h3 className="mt-2 type-h3 text-strong">{item.title}</h3>
                        <p className="mt-2 type-body text-ink">{item.description}</p>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
            {proof.notes.length > 0 && (
              <Reveal className="mt-6">
                <div className="space-y-2 border-l-2 border-accent-line pl-4">
                  {proof.notes.map((note) => (
                    <p key={note} className="max-w-3xl type-small text-muted">
                      {note}
                    </p>
                  ))}
                </div>
              </Reveal>
            )}
          </>
        )}

        {proof.kind === "verified-projects" && (
          <>
            <StatusNote icon={BadgeCheck} label={proof.label} note={proof.note} />
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {proof.projects.map((project, index) => (
                <Reveal key={project.title} delay={Math.min(index * 0.06, 0.12)}>
                  <article className="group flex h-full flex-col rounded-[1.5rem] border border-line bg-surface p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-md sm:p-6">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-mist">
                      <Image
                        src={project.visual}
                        alt={project.visualAlt}
                        fill
                        unoptimized={project.visual.endsWith(".svg")}
                        sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, calc(100vw - 72px)"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <p className="mt-5 type-eyebrow text-accent">Verified project</p>
                    <h3 className="mt-2 type-h3 text-strong">{project.title}</h3>
                    <p className="mt-2 type-body text-ink">{project.description}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${project.title} technologies`}>
                      {project.technologies.map((technology) => (
                        <li
                          key={technology}
                          className="rounded-full border border-line bg-mist px-2.5 py-1 type-meta font-semibold text-strong"
                        >
                          {technology}
                        </li>
                      ))}
                    </ul>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} live (opens in new tab)`}
                        className="mt-auto inline-flex items-center gap-1.5 pt-5 type-btn text-accent underline-offset-4 hover:underline"
                      >
                        View live <ArrowUpRight className="h-4 w-4" aria-hidden />
                      </a>
                    )}
                  </article>
                </Reveal>
              ))}
            </div>
          </>
        )}

        {proof.kind !== "capability-only" && (
          <Reveal className="mt-7">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 rounded-full type-btn text-accent underline-offset-4 hover:underline"
            >
              Explore all services <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
