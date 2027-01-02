import {
  Boxes,
  CreditCard,
  Gauge,
  Megaphone,
  Search,
  ShoppingBag,
  Smartphone,
  Store,
  TrendingUp,
  Unplug,
} from "lucide-react";
import { getService } from "@/data/services";
import type { IndustryCaseStudy, PortfolioItem } from "@/types";

/**
 * E-commerce industry page.
 * Verified related work consists of existing design portfolio entries
 * ("Ecommerce App" and "Ecommerce App UI Kit") pulled verbatim from
 * data/services.ts. No live commerce implementation, client names or business
 * outcomes are claimed.
 */
const ecommerceDesignWork: PortfolioItem[] = [
  ...(getService("mobile-apps")?.portfolio.filter((item) => item.title === "Ecommerce App") ?? []),
  ...(getService("ui-ux")?.portfolio.filter((item) => item.title === "Ecommerce App UI Kit") ?? []),
];

const designNotes = [
  getService("mobile-apps")?.portfolioNote,
  getService("ui-ux")?.portfolioNote,
].filter((note): note is string => Boolean(note));

export const ecommerceCaseStudy: IndustryCaseStudy = {
  slug: "ecommerce",
  index: "03",
  name: "E-commerce",
  heroTitle: "E-commerce experiences built for",
  heroAccent: "discovery, trust and scale.",
  heroLead:
    "Online stores, commerce experiences and scalable e-commerce platforms — designed around how customers browse, compare and buy.",
  heroImage: {
    src: "/assets/projects/restaurant-management.avif",
    alt: "Tablet displaying a restaurant analytics dashboard beside a card reader and fruit bowls",
  },
  overviewTitle: "A storefront is only the visible layer of commerce.",
  overview: [
    "Behind every online store is a chain of experiences: product discovery, product detail, cart, checkout, order updates and support. Each step shapes whether a customer completes a purchase.",
    "Devronic's E-commerce capability covers online stores, commerce experiences and scalable e-commerce platforms. We design and engineer storefronts and supporting systems with attention to clarity, performance and maintainability.",
    "Our published E-commerce-related work currently consists of interface and mobile app design. This page separates that verified design work from the wider commerce capability we can propose for your project.",
  ],
  focus: ["Online stores", "Commerce experiences", "Scalable platforms"],
  challenges: [
    {
      title: "High-friction product discovery",
      description:
        "Weak search, unclear categories and slow pages make it harder for shoppers to find what they came for.",
      icon: Search,
    },
    {
      title: "Checkout drop-off",
      description:
        "Long forms, unclear costs and poor mobile layouts create unnecessary friction at the final step of a purchase.",
      icon: CreditCard,
    },
    {
      title: "Disconnected commerce operations",
      description:
        "Catalogue, orders, inventory views and customer communication often live in separate tools that are hard to keep aligned.",
      icon: Unplug,
    },
    {
      title: "Scaling traffic and catalogue growth",
      description:
        "Storefronts need to stay fast and dependable as products, traffic and integrations grow.",
      icon: Gauge,
    },
  ],
  solutionsNote:
    "Proposed approaches that we would scope and validate with your team. These describe solution capability — not completed client implementations or business results.",
  solutions: [
    {
      title: "Online stores with a clear buying path",
      description:
        "Responsive storefronts with clear navigation, product presentation and a streamlined path from discovery to checkout.",
      icon: Store,
      deliverables: [
        "Category and product pages",
        "Cart and checkout flows",
        "Search and filtering experiences",
      ],
    },
    {
      title: "Commerce experiences and UI kits",
      description:
        "Reusable interface systems and mobile commerce designs that keep the shopping experience consistent across screens.",
      icon: Smartphone,
      deliverables: [
        "Mobile commerce app UI",
        "Design system components",
        "Order and account views",
      ],
    },
    {
      title: "Scalable e-commerce platforms",
      description:
        "Platform architecture and admin tools that support catalogue management, orders and future integrations.",
      icon: Boxes,
      deliverables: [
        "Product and catalogue management",
        "Order management dashboards",
        "Role-based admin access",
      ],
    },
    {
      title: "Discovery and growth support",
      description:
        "SEO-ready page structure and digital marketing support to help products and campaigns get found.",
      icon: Megaphone,
      deliverables: [
        "SEO-friendly content structure",
        "Campaign landing pages",
        "Product content patterns",
      ],
    },
  ],
  capabilities: [
    {
      title: "Storefront design and build",
      description:
        "Responsive online stores with clear product presentation and navigation.",
      icon: ShoppingBag,
    },
    {
      title: "Mobile commerce experiences",
      description:
        "Shopping interfaces designed for smaller screens and on-the-go browsing.",
      icon: Smartphone,
    },
    {
      title: "Cart and checkout flows",
      description:
        "Simplified purchase paths with clear states, validation and feedback.",
      icon: CreditCard,
    },
    {
      title: "Catalogue and order admin",
      description:
        "Internal tools for managing products, catalogue structure and orders.",
      icon: Boxes,
    },
    {
      title: "Scalable architecture",
      description:
        "Maintainable front-end and back-end foundations designed to grow with your catalogue and traffic.",
      icon: Gauge,
    },
    {
      title: "SEO and content foundations",
      description:
        "Structured pages and content patterns that support discoverability.",
      icon: TrendingUp,
    },
  ],
  approach: {
    intro:
      "Our delivery process stays consistent across industries. For E-commerce, we place extra emphasis on the buying journey, performance-minded build decisions and clean catalogue and order operations.",
    emphasis: ["Buying-journey UX", "Performance-minded build", "Scalable foundations"],
  },
  proof: {
    kind: "design-work",
    label: "Verified design work",
    eyebrow: "Verified work",
    heading: "E-commerce design work we can walk you through.",
    note: "Our published E-commerce-related work is interface and mobile app design. These items are verified portfolio entries — design deliverables, not claims of a live storefront implementation, client names or business results.",
    items: ecommerceDesignWork,
    notes: designNotes,
  },
  relatedServices: ["websites", "mobile-apps", "ui-ux", "digital-marketing-seo"],
  metaTitle: "E-commerce Development & Design Capabilities",
  metaDescription:
    "Devronic's E-commerce capabilities cover online stores, commerce experiences and scalable e-commerce platforms — plus verified E-commerce app and UI kit design work.",
};
