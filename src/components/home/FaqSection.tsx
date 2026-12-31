import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { Eyebrow } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import FaqAccordion from "@/components/ui/FaqAccordion";
import { faqs } from "@/data/faq";
import { site } from "@/data/site";

/** FAQ section — sticky editorial intro + accessible accordion + FAQPage JSON-LD. */
export default function FaqSection() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <section id="faq" className="relative overflow-hidden bg-mist py-14 sm:py-16 lg:py-20">
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 opacity-30" />
      <div className="container relative grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <Eyebrow>FAQ</Eyebrow>
              <h2 className="mt-5 font-display text-[clamp(2.4rem,5vw,4.2rem)] font-semibold leading-[1.0] tracking-tight text-navy-900">
                Frequently asked
                <span className="block bg-gradient-to-r from-royal-600 to-cyana-500 bg-clip-text text-transparent">
                  questions.
                </span>
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-ink">
                Clear answers about working with Devronic — our services, process,
                technology, timelines, pricing and support.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-10">
              <div className="max-w-md rounded-[1.5rem] border border-line bg-white p-6 shadow-sm sm:p-7">
                <p className="font-display text-xl font-semibold tracking-tight text-navy-900">
                  Still have a question?
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink">
                  Tell us what you have in mind and we&apos;ll get back to you.
                </p>
                <Link
                  href="/contact"
                  className="group mt-5 inline-flex items-center gap-2 rounded-full bg-navy-800 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-royal-700"
                >
                  Start a conversation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-5 text-sm font-medium">
                  <a
                    href={site.phoneHref}
                    className="inline-flex items-center gap-2 text-navy-800 transition-colors hover:text-royal-700"
                  >
                    <Phone className="h-4 w-4 text-royal-600" aria-hidden />
                    {site.phoneDisplay}
                  </a>
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-flex items-center gap-2 break-all text-navy-800 transition-colors hover:text-royal-700"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-royal-600" aria-hidden />
                    {site.email}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.08} className="lg:col-span-7">
          <FaqAccordion items={faqs} />
        </Reveal>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </section>
  );
}
