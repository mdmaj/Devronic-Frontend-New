import type { Industry } from "@/types";

/**
 * Industry positioning for the home page showcase.
 * Descriptions are initial positioning statements supplied by Devronic — not
 * claims about completed client work. Each `href` points to its case study.
 */
export const industries: Industry[] = [
  {
    slug: "edtech",
    index: "01",
    name: "EdTech",
    description:
      "Learning platforms, LMS, online education and student management systems — shaped around how learners, educators and institutions work.",
    tagline: "Learning platforms & LMS",
    href: "/industries/edtech",
    focus: ["Education platforms", "Digital learning", "Management solutions"],
    solutions: [
      "Learning platforms",
      "Learning management systems (LMS)",
      "Online education",
      "Student management systems",
    ],
    image: {
      src: "/assets/projects/edutech-img.avif",
      alt: "Instructor presenting to a room of learners during a digital learning session",
      position: "50% 45%",
    },
  },
  {
    slug: "healthcare",
    index: "02",
    name: "Healthcare",
    description:
      "Healthcare platforms, appointment systems, patient experiences and operational software — designed around the realities of care delivery.",
    tagline: "Care platforms & operations",
    href: "/industries/healthcare",
    focus: ["Digital healthcare", "Patient experiences", "Healthcare technology"],
    solutions: [
      "Healthcare platforms",
      "Appointment systems",
      "Patient experiences",
      "Operational software",
    ],
    image: {
      src: "/assets/projects/healthcare.avif",
      alt: "Tablet displaying medical diagnostic visuals beside a stethoscope and capsules",
      position: "50% 58%",
    },
  },
  {
    slug: "ecommerce",
    index: "03",
    name: "E-commerce",
    description:
      "Online stores, commerce platforms, payment experiences and scalable product systems — built for modern retail.",
    tagline: "Commerce & payment experiences",
    href: "/industries/ecommerce",
    focus: ["Online stores", "Commerce experiences", "Scalable platforms"],
    solutions: [
      "Online stores",
      "Commerce platforms",
      "Payment experiences",
      "Scalable product systems",
    ],
    image: {
      src: "/assets/projects/E-Commerce.avif",
      alt: "Shopping cart stacked with cardboard parcels against a blue background",
      position: "50% 55%",
    },
  },
  {
    slug: "startups",
    index: "04",
    name: "Startups",
    description:
      "MVP development, SaaS products, product validation and scalable digital platforms — from first concept to launch.",
    tagline: "MVPs & SaaS products",
    href: "/industries/startups",
    focus: ["MVP development", "Product engineering", "Scalable products"],
    solutions: [
      "MVP development",
      "SaaS products",
      "Product validation",
      "Scalable digital platforms",
    ],
    image: {
      src: "/assets/services/web-development.avif",
      alt: "Developer workspace with a code editor and a portfolio website on two monitors",
      position: "50% 45%",
    },
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((industry) => industry.slug === slug);
}
