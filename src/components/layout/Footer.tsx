import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { LogoLockup } from "@/components/ui/Logo";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/data/site";
import { services } from "@/data/services";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-navy-800/10 bg-mist">
      <div className="container pt-12 sm:pt-14 lg:pt-16">
        <div className="grid gap-10 pb-12 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1fr_1.15fr] lg:gap-12 lg:pb-14">
          <div>
            <Link href="/" className="inline-block rounded-lg">
              <LogoLockup />
            </Link>
            <p className="mt-6 max-w-sm leading-relaxed text-ink">
              Building innovative web, mobile, and AI/ML solutions that transform businesses
              and drive growth in the digital age.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2.5" aria-label="Social links">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${site.legalName} on ${s.label} (opens in new tab)`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-navy-200 bg-white px-4 py-2 text-sm font-medium text-navy-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-royal-600 hover:text-royal-700"
                  >
                    {s.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile: Explore + Services share one two-column row; md+ they rejoin the outer grid. */}
          <div className="grid grid-cols-2 gap-x-4 md:contents">
            <nav aria-label="Footer">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Explore</h2>
              <ul className="mt-4 space-y-2.5 text-[0.9375rem] font-medium sm:mt-5 sm:space-y-3 sm:text-base">
                {[
                  { label: "Home", href: "/" },
                  { label: "About Us", href: "/about" },
                  { label: "Services", href: "/services" },
                  { label: "Projects", href: "/#projects" },
                  { label: "Testimonials", href: "/#testimonials" },
                  { label: "FAQ", href: "/#faq" },
                  { label: "Contact", href: "/contact" },
                ].map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-navy-800 underline-offset-4 transition-colors hover:text-royal-700 hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Services">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Services</h2>
              <ul className="mt-4 space-y-2.5 text-[0.9375rem] font-medium sm:mt-5 sm:space-y-3 sm:text-base">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={s.href} className="text-navy-800 underline-offset-4 transition-colors hover:text-royal-700 hover:underline">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Get in touch</h2>
            <address className="mt-5 space-y-4 not-italic leading-relaxed">
              <p className="flex gap-3 text-navy-800">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-royal-600" aria-hidden />
                <span>{site.address}</span>
              </p>
              <p>
                <a href={site.phoneHref} className="flex gap-3 font-medium text-navy-800 transition-colors hover:text-royal-700">
                  <Phone className="mt-1 h-4 w-4 shrink-0 text-royal-600" aria-hidden />
                  {site.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={`mailto:${site.email}`} className="flex gap-3 break-all font-medium text-navy-800 transition-colors hover:text-royal-700">
                  <Mail className="mt-1 h-4 w-4 shrink-0 text-royal-600" aria-hidden />
                  {site.email}
                </a>
              </p>
            </address>
            <Link href="/contact" className="group mt-7 inline-flex items-center gap-2 rounded-full bg-navy-800 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-royal-700">
              Start a project
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </Link>
          </div>
        </div>

        {/* Giant wordmark */}
        <Reveal>
          <p aria-hidden className="select-none whitespace-nowrap text-center font-display text-[14.5vw] font-bold uppercase leading-[0.85] tracking-tight text-navy-900/90">
            Devronic<span className="text-cyana-500">.</span>
          </p>
        </Reveal>

        <div className="mt-3 flex flex-col items-start justify-between gap-3 border-t border-navy-800/10 py-6 text-sm text-muted sm:flex-row sm:items-center">
          <p>© {year} {site.legalName}. All rights reserved.</p>
          <p className="hidden md:block">Design · Develop · Deploy · Disrupt</p>
          <a href="#main-content" className="inline-flex items-center gap-1.5 font-medium text-navy-800 transition-colors hover:text-royal-700">
            Back to top <ArrowUp className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
