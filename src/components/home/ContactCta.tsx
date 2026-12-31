import { Suspense } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/contact/ContactForm";
import { contactCopy } from "@/data/site";

export default function ContactCta() {
  return (
    <section className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-20">
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="container relative">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: editorial CTA */}
          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow>Start a project</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <Link href="/contact" className="group mt-6 block">
                <span className="block font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[0.98] tracking-tight text-navy-900">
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
              <p className="mt-6 max-w-md text-base leading-relaxed text-ink sm:text-lg">{contactCopy.text}</p>
            </Reveal>
          </div>

          {/* Right: medium compact contact form */}
          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="mx-auto w-full max-w-lg rounded-[1.5rem] border border-line bg-mist/70 p-5 shadow-sm sm:p-6 lg:mx-0 lg:ml-auto">
              <Suspense fallback={<p className="text-sm text-muted">Loading the form…</p>}>
                <ContactForm compact />
              </Suspense>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
