import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/contact/ContactForm";
import { contactCopy } from "@/data/site";

export default function ContactCta() {
  return (
    <section className="relative overflow-hidden bg-canvas py-14 sm:py-16 lg:py-20">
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
                <span className="block type-h2 text-strong">
                  Let&apos;s build
                  <span className="block bg-gradient-to-r from-accent via-accent-mid to-highlight bg-clip-text text-transparent">
                    something great
                  </span>
                  <span className="flex items-center gap-4">
                    together.
                    <span aria-hidden className="flex h-[0.72em] w-[0.72em] shrink-0 items-center justify-center rounded-full bg-primary text-on-primary transition-all duration-500 group-hover:rotate-45 group-hover:bg-primary-hover">
                      <ArrowUpRight className="h-[0.42em] w-[0.42em]" />
                    </span>
                  </span>
                </span>
              </Link>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-md type-lead text-ink">{contactCopy.text}</p>
            </Reveal>
          </div>

          {/* Right: medium compact contact form */}
          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="mx-auto w-full max-w-lg rounded-[1.5rem] border border-line bg-mist/70 p-5 shadow-sm sm:p-6 lg:mx-0 lg:ml-auto">
              <ContactForm compact idPrefix="cta" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
