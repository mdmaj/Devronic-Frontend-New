import {
  BrainCircuit,
  Clapperboard,
  Code2,
  Palette,
  PenTool,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import type { PortfolioItem, Service } from "@/types";

interface ServiceEntry extends Omit<Service, "icon"> {
  icon: LucideIcon;
  portfolio: PortfolioItem[];
  portfolioNote?: string;
}

/** Exact existing service titles/descriptions (Audit §3.2) and portfolio content (§3.3). */
export const services: ServiceEntry[] = [
  {
    slug: "websites",
    index: "01",
    title: "Web Development",
    shortTitle: "Websites",
    cardTitle: "Websites",
    description: "Modern, scalable, and SEO-optimized websites for every business need.",
    href: "/websites",
    icon: Code2,
    accent: "from-royal-600 to-electric-500",
    image: {
      src: "/assets/services/web-development.avif",
      alt: "Developer workspace with a code editor and a portfolio website on two monitors",
    },
    portfolio: [
      {
        title: "Chatbot",
        category: "AI",
        description:
          "AI chatbot visualizing oceanographic data with interactive Leaflet maps.",
        image: {
          src: "/assets/projects/oceanographic-chatbot.avif",
          alt: "Tablet displaying a project board with a performance metrics monitor behind it",
        },
        link: { label: "View live", href: "https://float-ai.vercel.app" },
      },
      {
        title: "Real Estate",
        category: "Business",
        description: "Professional listing website for real estate properties.",
        image: {
          src: "/images/project-estate.svg",
          alt: "Abstract visual for the real estate web platform with property listing cards",
        },
        link: { label: "View live", href: "https://devinehomz.com" },
      },
      {
        title: "SaaS Dashboard",
        category: "SaaS",
        description: "Interactive dashboard for restaurant management system.",
        image: {
          src: "/assets/projects/restaurant-management.avif",
          alt: "Tablet displaying a restaurant analytics dashboard beside a card reader and fruit bowls",
        },
      },
    ],
  },
  {
    slug: "mobile-apps",
    index: "02",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    cardTitle: "Mobile Applications",
    description: "High-performance Android & iOS apps built with robust architecture.",
    href: "/mobile-apps",
    icon: Smartphone,
    accent: "from-electric-500 to-cyana-500",
    image: {
      src: "/assets/services/mobile-apps.avif",
      alt: "Hand holding a phone displaying a restaurant discovery app above a dining table",
    },
    portfolio: [
      { title: "Real Estate App", category: "Real Estate", description: "Real estate mobile app design." },
      { title: "Ecommerce App", category: "Ecommerce", description: "Ecommerce mobile app design." },
      { title: "Food Delivery App", category: "Food Delivery", description: "Food delivery mobile app design." },
      { title: "Travel App", category: "Travel", description: "Travel mobile app design." },
    ],
    portfolioNote:
      "The detailed designs for these apps are available in our design files — get in touch and we will walk you through them.",
  },
  {
    slug: "ai-ml",
    index: "03",
    title: "AI & ML Solutions",
    shortTitle: "AI & ML",
    cardTitle: "AI & Machine Learning",
    description: "Transform data into insights with artificial intelligence and learning.",
    href: "/ai-ml",
    icon: BrainCircuit,
    accent: "from-navy-800 to-royal-600",
    image: {
      src: "/assets/services/ai-ml.avif",
      alt: "Cyan wireframe 3D portrait of a human head against a dark navy background",
      position: "50% 22%",
    },
    portfolio: [
      {
        title: "Predictive Analytics",
        category: "Data Science",
        description: "Forecasting trends and behaviors using advanced algorithms.",
      },
      {
        title: "Chatbot Integration",
        category: "NLP",
        description: "Intelligent conversational agents for customer support.",
      },
      {
        title: "Image Recognition",
        category: "Computer Vision",
        description: "Automated image analysis and object detection.",
      },
      {
        title: "Recommendation Engine",
        category: "Machine Learning",
        description: "Personalized content recommendations for users.",
      },
    ],
  },
  {
    slug: "graphic-design",
    index: "04",
    title: "Graphic Designing",
    shortTitle: "Graphic Design",
    cardTitle: "Graphic Design",
    description: "Impactful branding, illustrations, and graphics for your visual identity.",
    href: "/graphic-design",
    icon: Palette,
    accent: "from-royal-500 to-cyana-400",
    image: {
      src: "/assets/services/graphic-design.avif",
      alt: "Dark creative studio desk with a monitor showing colorful digital artwork and Adobe app tiles",
    },
    portfolio: [
      {
        title: "LinkedIn Posts",
        category: "Social Media",
        description: "Professional LinkedIn posts to boost your professional presence.",
      },
      {
        title: "Instagram Posts",
        category: "Social Media",
        description: "Engaging Instagram posts to grow your audience.",
      },
    ],
  },
  {
    slug: "ui-ux",
    index: "05",
    title: "UI/UX Designing",
    shortTitle: "UI/UX",
    cardTitle: "UI/UX Design",
    description: "Engaging, user-centric interfaces to delight and empower your users.",
    href: "/ui-ux",
    icon: PenTool,
    accent: "from-electric-600 to-royal-400",
    image: {
      src: "/assets/services/ui-ux.avif",
      alt: "Designer reviewing a detailed 3D product design on a large monitor",
    },
    portfolio: [
      { title: "Real Estate UI Kit", category: "Interface Design", description: "Real estate interface design system." },
      { title: "Ecommerce App UI Kit", category: "Interface Design", description: "Ecommerce interface design system." },
      { title: "Food Delivery App UI Kit", category: "Interface Design", description: "Food delivery interface design system." },
      { title: "Travel App Design UI", category: "Interface Design", description: "Travel interface design system." },
    ],
    portfolioNote:
      "These interface kits are part of our design work — get in touch and we will walk you through the full files.",
  },
  {
    slug: "ai-video",
    index: "06",
    title: "AI-Generated Videos",
    shortTitle: "AI Video",
    cardTitle: "AI Video Production",
    description: "AI powered video content to elevate your marketing campaign.",
    href: "/ai-video",
    icon: Clapperboard,
    accent: "from-navy-700 to-electric-500",
    image: {
      src: "/assets/services/ai-video.avif",
      alt: "Video editing suite showing a graded music clip, editing timeline and color-grading wheels",
    },
    portfolio: [
      {
        title: "Product Demo",
        category: "Marketing",
        description: "AI-generated product demonstration video.",
      },
      {
        title: "Social Media Ad",
        category: "Advertising",
        description: "Short, engaging video ad for social media platforms.",
      },
      {
        title: "Explainer Video",
        category: "Storytelling",
        description: "Animated explainer video simplifying complex concepts.",
      },
      {
        title: "Virtual Presenter",
        category: "Communication",
        description: "AI avatar presenting company updates.",
      },
    ],
  },
];

export function getService(slug: string): ServiceEntry | undefined {
  return services.find((s) => s.slug === slug);
}

export type { ServiceEntry };
