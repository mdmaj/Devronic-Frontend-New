import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Eyebrow } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { contactCopy, site } from "@/data/site";

export default function ContactCta() {
  return (
    <section className="relative overflow-hidden bg-white py-28 lg:py-40">
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="container relative">
        <Reveal>
          <Eyebrow>Start a project</Eyebrow>
        </Reveal>
        <Reveal delay={0.08}>
          <Link href="/contact" className="group mt-8 block max-w-6xl">
            <span className="block font-display text-[clamp(2.8rem,8vw,7.5rem)] font-semibold leading-[0.98] tracking-tight text-navy-900">
              Let&apos;s build
              <span className="block bg-gradient-to-r from-royal-600 via-electric-500 to-cyana-500 bg-clip-text text-transparent">
                something great
              </span>
              <span className="flex items-center gap-4">
                together.
                <span aria-hidden className="flex h-[0.72em] w-[0.72em] shrink-0 items-center justify-center rounded-full bg-navy-800 text-white transition-all duration-500 group-hover:rotate-45 group-hover:bg-royal-700">
                  <ArrowUpRight className="h-[0.42em] w-[0.42em]" />
                </span>
              </span>
            </span>
          </Link>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink">{contactCopy.text}</p>
        </Reveal>

        <Reveal delay={0.22} className="mt-16">
          <address className="grid gap-8 border-t border-navy-800/10 pt-10 not-italic sm:grid-cols-3">
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                <Phone className="h-4 w-4 text-royal-600" aria-hidden /> Call us
              </p>
              <a href={site.phoneHref} className="mt-2.5 block font-display text-xl font-semibold text-navy-900 underline-offset-4 hover:text-royal-700 hover:underline">
                {site.phoneDisplay}
              </a>
            </div>
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                <Mail className="h-4 w-4 text-royal-600" aria-hidden /> Email us
              </p>
              <a href={`mailto:${site.email}`} className="mt-2.5 block break-all font-display text-xl font-semibold text-navy-900 underline-offset-4 hover:text-royal-700 hover:underline">
                {site.email}
              </a>
            </div>
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                <MapPin className="h-4 w-4 text-royal-600" aria-hidden /> Visit us
              </p>
              <p className="mt-2.5 font-display text-xl font-semibold leading-snug text-navy-900">{site.address}</p>
            </div>
          </address>
        </Reveal>
      </div>
    </section>
  );
}
