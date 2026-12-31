import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { Eyebrow } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/contact/ContactForm";
import { contactCopy, site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description: `${contactCopy.text} Call ${site.phoneDisplay}, email ${site.email}, or visit us at ${site.address}.`,
  path: "/contact",
});

const facts = [
  { icon: Phone, label: "Call us", value: site.phoneDisplay, href: site.phoneHref },
  { icon: Mail, label: "Email us", value: site.email, href: `mailto:${site.email}` },
  { icon: MapPin, label: "Visit us", value: site.address },
];

export default function ContactPage() {
  return (
    <section className="bg-gradient-wash pb-14 pt-28 sm:pt-32 lg:pb-20 lg:pt-32">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Contact</Eyebrow>
              <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-navy-800">
                {contactCopy.heading}
              </h1>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-ink">{contactCopy.text}</p>
              <address className="mt-10 space-y-6 not-italic">
                {facts.map((f) => (
                  <div key={f.label} className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-royal-600 shadow-sm">
                      <f.icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-muted">{f.label}</p>
                      {f.href ? (
                        <a href={f.href} className="break-all font-semibold text-navy-800 hover:text-royal-700">{f.value}</a>
                      ) : (
                        <p className="font-semibold text-navy-800">{f.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </address>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-[1.75rem] border border-line bg-white p-7 shadow-md sm:p-10">
              <Suspense fallback={<p className="text-muted">Loading the form…</p>}>
                <ContactForm />
              </Suspense>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
