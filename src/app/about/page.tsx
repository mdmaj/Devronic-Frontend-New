import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ProcessSection from "@/components/home/ProcessSection";
import ContactCta from "@/components/home/ContactCta";
import { aboutCopy } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "Devronic Technologies is dedicated to transforming ideas into intelligent software solutions that drive innovation and real-world impact for businesses worldwide.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="bg-gradient-wash pb-12 pt-28 sm:pt-32 lg:pb-16 lg:pt-32">
        <div className="container">
          <SectionHeading
            as="h1"
            eyebrow="About Devronic"
            title={<>We build future-ready <span className="bg-gradient-to-r from-royal-600 to-cyana-500 bg-clip-text text-transparent">software</span></>}
            lead={aboutCopy.subline}
          />
          <div className="mt-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-7">
              <p className="text-xl leading-relaxed text-ink">{aboutCopy.paragraph}</p>
              <p className="mt-6 max-w-2xl leading-relaxed text-ink">
                Our work spans websites, mobile apps, AI &amp; ML solutions, graphic design,
                UI/UX design and AI-generated video — the six services explored under{" "}
                <Link href="/services" className="font-semibold text-royal-700 underline-offset-4 hover:underline">Our Services</Link>.
              </p>
              <Link href="/contact" className="mt-9 inline-flex items-center gap-2 rounded-full bg-royal-600 px-8 py-3.5 font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-royal-700">
                Talk to us <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
            </Reveal>
            <Reveal delay={0.12} className="lg:col-span-5">
              <figure className="overflow-hidden rounded-[1.75rem] border border-line shadow-md">
                <Image src="/images/about-visual.svg" alt="Abstract visual representing Devronic's software design and engineering work" width={1200} height={900} unoptimized className="h-auto w-full" />
                <figcaption className="bg-white px-6 py-4 font-medium text-navy-800">{aboutCopy.imageCaption}</figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>
      <ProcessSection />
      <ContactCta />
    </>
  );
}
