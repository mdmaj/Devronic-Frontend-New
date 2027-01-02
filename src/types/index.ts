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

/** One industry positioning block on the home page showcase. */
export interface Industry {
  slug: string;
  index: string;
  name: string;
  /** Concise sector positioning shown in the home showcase. */
  description: string;
  /** Short supporting phrase for the showcase navigation. */
  tagline: string;
  /** Case-study route this industry links to. */
  href: string;
  /** Short capability phrases drawn from the description (used across visuals). */
  focus: string[];
  /** Digital solutions Devronic can build for the sector. */
  solutions: string[];
  /** Showcase / hero imagery for the sector. */
  image: ServiceImage;
}

/** One business challenge listed in an industry case study. */
export interface IndustryChallenge {
  title: string;
  description: string;
  icon: LucideIcon;
}

/** One proposed solution with its potential building blocks. */
export interface IndustrySolution {
  title: string;
  description: string;
  icon: LucideIcon;
  deliverables: string[];
}

/** One feature / capability tile on an industry case study page. */
export interface IndustryCapability {
  title: string;
  description: string;
  icon: LucideIcon;
}

/**
 * Evidence shown on an industry page. Pages without verified client work must
 * use "capability-only" so proposed solutions are never presented as delivered
 * projects; "design-work" and "verified-projects" only reference existing,
 * verified portfolio / project data.
 */
export type IndustryProof =
  | {
      kind: "verified-projects";
      /** Short status label shown in the hero and at-a-glance card. */
      label: string;
      eyebrow: string;
      heading: string;
      note: string;
      projects: Project[];
    }
  | {
      kind: "design-work";
      label: string;
      eyebrow: string;
      heading: string;
      note: string;
      items: PortfolioItem[];
      notes: string[];
    }
  | {
      kind: "capability-only";
      label: string;
      eyebrow: string;
      heading: string;
      note: string;
    };

/** Structured content for one /industries/[slug] page. */
export interface IndustryCaseStudy {
  slug: string;
  index: string;
  name: string;
  /** Hero headline split into a plain lead-in and an accent gradient span. */
  heroTitle: string;
  heroAccent: string;
  heroLead: string;
  /** Photo for image-led hero blocks (EdTech / Healthcare use coded visuals). */
  heroImage?: ServiceImage;
  overviewTitle: string;
  overview: string[];
  /** Exact positioning phrases drawn from the industry description. */
  focus: string[];
  challenges: IndustryChallenge[];
  solutionsNote: string;
  solutions: IndustrySolution[];
  capabilities: IndustryCapability[];
  /** Only set when supported by verified project information. */
  techStack?: {
    note: string;
    technologies: string[];
  };
  approach: {
    intro: string;
    emphasis: string[];
  };
  proof: IndustryProof;
  /** Slugs from data/services.ts shown as related services. */
  relatedServices: string[];
  metaTitle: string;
  metaDescription: string;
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

/**
 * A genuine, client-approved logo. Artwork must be supplied or verified by
 * Devronic; never seed this list with invented brands or unapproved marks.
 */
export interface ClientLogo {
  /** Organization name used for the accessible label and alt text. */
  name: string;
  /** Public path to an approved SVG, PNG or WebP logo file. */
  src: string;
  /** Intrinsic artwork dimensions (viewBox for SVG, pixels for PNG/WebP). */
  width: number;
  height: number;
  /**
   * Optional reversed / light-on-dark logo used with the dark theme. Without
   * it, the logo is shown on a white plate in both themes so its colours stay
   * intact.
   */
  darkSrc?: string;
  /** Optional verified public destination, opened in a new tab. */
  href?: string;
}

/** A verified, client-approved testimonial. Never seed with invented content. */
export interface Testimonial {
  quote: string;
  name: string;
  role?: string;
  company?: string;
}
