import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { getService, services, type ServiceEntry } from "@/data/services";
import { cn } from "@/lib/utils";

/**
 * Shared service-page template (Milestone: service routes).
 * Portfolio items come verbatim from data/services.ts (Audit §3.3);
 * deep portfolio media (full images, video player, design files)
 * is wired per-service in the next milestone — items render here
 * with their real titles, descriptions and external proof links.
 */
export default function ServiceDetail({ slug }: { slug: string }) {
  const service: ServiceEntry | undefined = getService(slug);
  if (!service) return null;
  const Icon = service.icon;
  const related = services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <section className="bg-gradient-wash pb-12 pt-28 sm:pt-32 lg:pb-16 lg:pt-32">
        <div className="container">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
            <Link href="/" className="hover:text-accent">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <Link href="/services" className="hover:text-accent">Services</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <span aria-current="page" className="font-medium text-strong">{service.title}</span>
          </nav>

          <div className="mt-8 grid items-center gap-8 sm:mt-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <Eyebrow>Service {service.index}</Eyebrow>
              <h1 className="mt-5 type-h1 text-strong">
                {service.title}
              </h1>
              <p className="mt-6 max-w-xl type-lead text-ink">{service.description}</p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Link href={`/contact?service=${service.slug}`} className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3.5 type-btn text-on-brand shadow-md transition-all hover:-translate-y-0.5 hover:bg-brand-hover">
                  Start a project <ArrowRight className="h-5 w-5" aria-hidden />
                </Link>
                {service.portfolio.length > 0 && (
                  <a href="#work" className="inline-flex items-center rounded-full border border-line-strong bg-surface px-8 py-3.5 type-btn text-strong transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent">
                    See our work
                  </a>
                )}
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className={cn("group relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-gradient-to-br shadow-lg", service.accent)}>
                <Image
                  src={service.image.src}
                  alt={service.image.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 540px, calc(100vw - 40px)"
                  style={{ objectPosition: service.image.position ?? "50% 50%" }}
                  className="object-cover transition-transform duration-700 ease-out will-change-transform group-hover:scale-[1.04]"
                />
                <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/5 to-transparent" />
                <span aria-hidden className="absolute left-5 top-5 inline-flex items-center rounded-full bg-raised/90 px-3.5 py-1.5 type-meta font-semibold text-strong shadow-sm backdrop-blur-md">
                  {service.index} / 06
                </span>
                <span className="absolute bottom-5 left-5 inline-flex items-center gap-2.5 rounded-full bg-raised/90 py-2 pl-2.5 pr-4 type-btn text-strong shadow-sm backdrop-blur-md">
                  <span aria-hidden className={cn("flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br text-white", service.accent)}>
                    <Icon className="h-4 w-4" />
                  </span>
                  {service.shortTitle}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {service.portfolio.length > 0 && (
        <section id="work" className="bg-canvas py-14 sm:py-16 lg:py-20">
          <div className="container">
            <Reveal>
              <Eyebrow>Our work</Eyebrow>
              <h2 className="mt-4 type-h2 text-strong">
                {service.title} portfolio
              </h2>
            </Reveal>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {service.portfolio.map((item, i) => (
                <Reveal key={item.title} delay={Math.min(i * 0.06, 0.24)}>
                  <article className="group flex h-full flex-col rounded-[1.5rem] border border-line bg-surface p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-accent/50 hover:shadow-md">
                    {item.image ? (
                      <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-2xl bg-mist">
                        <Image
                          src={item.image.src}
                          alt={item.image.alt}
                          fill
                          unoptimized={item.image.src.endsWith(".svg")}
                          sizes="(min-width: 640px) 45vw, calc(100vw - 96px)"
                          style={{ objectPosition: item.image.position ?? "50% 50%" }}
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </div>
                    ) : (
                      <div className={cn("mb-6 flex h-36 items-center justify-center rounded-2xl bg-gradient-to-br", service.accent)} aria-hidden>
                        <Icon className="h-14 w-14 text-white/85 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.5} />
                      </div>
                    )}
                    <p className="type-eyebrow text-accent">{item.category}</p>
                    <h3 className="mt-2 type-h3 text-strong">{item.title}</h3>
                    <p className="mt-2 type-body text-ink">{item.description}</p>
                    {item.link && (
                      <a
                        href={item.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${item.link.label}: ${item.title} (opens in new tab)`}
                        className="mt-auto inline-flex items-center gap-1.5 pt-5 type-btn text-accent underline-offset-4 hover:underline"
                      >
                        {item.link.label} <ArrowUpRight className="h-4 w-4" aria-hidden />
                      </a>
                    )}
                  </article>
                </Reveal>
              ))}
            </div>

            {service.portfolioNote && (
              <Reveal className="mt-8">
                <p className="max-w-2xl type-body text-ink">{service.portfolioNote}</p>
              </Reveal>
            )}
          </div>
        </section>
      )}

      <section className="bg-mist py-14 sm:py-16 lg:py-20">
        <div className="container">
          <Reveal>
            <Eyebrow>Keep exploring</Eyebrow>
            <h2 className="mt-4 type-h3 text-strong">Related services</h2>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {related.map((r) => {
              const RIcon = r.icon;
              return (
                <Reveal key={r.slug}>
                  <Link href={r.href} className="group flex h-full flex-col rounded-[1.5rem] border border-line bg-raised p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-accent/50 hover:shadow-md">
                    <span className={cn("flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white", r.accent)}>
                      <RIcon className="h-6 w-6" aria-hidden />
                    </span>
                    <span className="mt-5 type-h4 text-strong group-hover:text-accent">{r.title}</span>
                    <span className="mt-2 type-body text-ink">{r.description}</span>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 type-btn text-accent">
                      Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
