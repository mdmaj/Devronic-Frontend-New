import type { LucideIcon } from "lucide-react";

export interface SiteInfo {
  name: string;
  legalName: string;
  tagline: string;
  address: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  socials: { label: string; href: string }[];
}

/** Editorial photo paired with a service (grid tile + detail-page hero). */
export interface ServiceImage {
  src: string;
  alt: string;
  /** CSS object-position used when cropping the source into the fixed-ratio frames. */
  position?: string;
}

/** One service — single source for home preview, /services and detail pages. */
export interface Service {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  /** Compact discipline label used on the home carousel cards. */
  cardTitle: string;
  description: string;
  href: string;
  icon: LucideIcon;
  accent: string; // tailwind-safe token key used for the visual panel gradient
  image: ServiceImage;
}

export interface PortfolioItem {
  title: string;
  category: string;
  description: string;
  /** Supplied project visual — falls back to the icon panel when absent. */
  image?: ServiceImage;
  /** External proof link where one exists in the existing content. */
  link?: { label: string; href: string };
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  /** Only set where a live URL exists in the existing content. */
  liveUrl?: string;
  visual: string;
  visualAlt: string;
}

/** One activity inside a process stage, paired with its Lucide icon. */
export interface ProcessActivity {
  label: string;
  icon: LucideIcon;
}

/** One tangible output of a process stage, paired with its Lucide icon. */
export interface ProcessDeliverable {
  label: string;
  icon: LucideIcon;
}

export interface ProcessStep {
  title: string;
  description: string;
  /** Stage identity icon (Lucide). */
  icon: LucideIcon;
  /** Short, action-oriented activities carried out during the stage. */
  activities: ProcessActivity[];
  /** Tangible outputs produced by the stage. */
  deliverables: ProcessDeliverable[];
  /** Relevant technologies from the site's existing named stack. */
  technologies?: string[];
}

/** Question/answer pair rendered by the FAQ accordion. */
export interface FaqItem {
  question: string;
  answer: string;
}

/** A verified, client-approved testimonial. Never seed with invented content. */
export interface Testimonial {
  quote: string;
  name: string;
  role?: string;
  company?: string;
}
