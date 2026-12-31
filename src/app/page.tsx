import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import AboutSection from "@/components/home/AboutSection";
import ServicesList from "@/components/services/ServicesList";
import WhyDevronic from "@/components/home/WhyDevronic";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import ProcessSection from "@/components/home/ProcessSection";
import Testimonials from "@/components/home/Testimonials";
import FaqSection from "@/components/home/FaqSection";
import ContactCta from "@/components/home/ContactCta";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/data/site";

export const metadata: Metadata = pageMetadata({ description: site.tagline, path: "/" });

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesList preview />
      <WhyDevronic />
      <FeaturedProjects />
      <ProcessSection />
      <Testimonials />
      <FaqSection />
      <ContactCta />
    </>
  );
}
