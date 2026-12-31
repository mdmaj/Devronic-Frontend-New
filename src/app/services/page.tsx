import type { Metadata } from "next";
import ServicesList from "@/components/services/ServicesList";
import ContactCta from "@/components/home/ContactCta";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Our Services",
  description:
    "Web Development, Mobile App Development, AI & ML Solutions, Graphic Designing, UI/UX Designing, and Digital Marketing and SEO — comprehensive digital solutions engineered to transform your vision into reality.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="bg-gradient-wash pb-8 pt-28 sm:pt-32 lg:pb-10 lg:pt-32">
        <div className="container">
          <Eyebrow>What we do</Eyebrow>
          <h1 className="mt-5 max-w-3xl font-display text-5xl font-semibold leading-[1.05] tracking-tight text-navy-800 sm:text-6xl">
            Services built around your{" "}
            <span className="bg-gradient-to-r from-royal-600 to-cyana-500 bg-clip-text text-transparent">vision</span>
          </h1>
        </div>
      </section>
      <ServicesList />
      <ContactCta />
    </>
  );
}
