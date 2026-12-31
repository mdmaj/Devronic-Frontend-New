import {
  Activity,
  BadgeCheck,
  Boxes,
  Braces,
  Bug,
  Code2,
  Compass,
  FileText,
  Handshake,
  Headphones,
  Headset,
  Layers,
  LifeBuoy,
  LineChart,
  ListChecks,
  Map,
  Palette,
  PenTool,
  RefreshCw,
  Rocket,
  Search,
  ShieldCheck,
  TrendingUp,
  Wrench,
} from "lucide-react";
import type { ProcessStep, Project } from "@/types";

/** Exact existing project copy (Audit §3.2). Live URLs only where they exist (§3.3). */
export const projects: Project[] = [
  {
    title: "Restaurant Management SaaS Platform",
    description:
      "Multi-tenant SaaS for restaurants with menu, orders, and billing automation.",
    technologies: ["React", "Node.js", "MongoDB"],
    visual: "/assets/projects/restaurant-management.avif",
    visualAlt: "Tablet displaying a restaurant analytics dashboard beside a card reader and fruit bowls",
  },
  {
    title: "Oceanographic Data Chatbot",
    description:
      "AI chatbot visualizing oceanographic data with interactive Leaflet maps.",
    technologies: ["Python", "Django", "React"],
    liveUrl: "https://float-ai.vercel.app",
    visual: "/assets/projects/oceanographic-chatbot.avif",
    visualAlt: "Tablet displaying a project board with a performance metrics monitor behind it",
  },
  {
    title: "Real Estate Web Platform",
    description:
      "Modern real estate site with smart filters, maps, and property management tools.",
    technologies: ["React", "AWS", "Firebase"],
    liveUrl: "https://devinehomz.com",
    visual: "/assets/unused/real-state.avif",
    visualAlt: "Real estate property imagery for the Devine Homz web platform",
  },
];

/**
 * Exact existing process steps (Audit §3.2).
 * Activities, deliverables and technologies expand each step only with facts
 * already published on the site (techStack below, service copy, projects) —
 * no invented certifications, tools, SLAs or guarantees.
 */
export const processSteps: ProcessStep[] = [
  {
    title: "Discovery & Planning",
    description: "We analyze your requirements and create a detailed project roadmap",
    icon: Compass,
    activities: [
      { label: "Analyze your requirements", icon: Search },
      { label: "Define the scope and core features", icon: ListChecks },
      { label: "Create a detailed project roadmap", icon: Map },
      { label: "Align on the plan before work begins", icon: Handshake },
    ],
    deliverables: [
      { label: "Requirements analysis", icon: FileText },
      { label: "Detailed project roadmap", icon: Map },
    ],
  },
  {
    title: "Design & Development",
    description: "Craft UI/UX and build robust scalable systems",
    icon: Code2,
    activities: [
      { label: "Craft the UI/UX", icon: PenTool },
      { label: "Build robust, scalable systems", icon: Layers },
      { label: "Develop front-end and back-end features", icon: Braces },
      { label: "Follow the agreed project roadmap", icon: Map },
    ],
    deliverables: [
      { label: "UI/UX design", icon: Palette },
      { label: "Scalable system build", icon: Boxes },
    ],
    technologies: ["React", "Vue", "Angular", "Node.js", "Python", "Django"],
  },
  {
    title: "Testing & Deployment",
    description: "Rigorous QA, launch and monitor",
    icon: Rocket,
    activities: [
      { label: "Run rigorous QA", icon: ShieldCheck },
      { label: "Resolve issues before launch", icon: Bug },
      { label: "Launch the product", icon: Rocket },
      { label: "Monitor performance after go-live", icon: Activity },
    ],
    deliverables: [
      { label: "QA-tested release", icon: BadgeCheck },
      { label: "Product launch", icon: Rocket },
      { label: "Performance monitoring", icon: LineChart },
    ],
    technologies: ["Docker", "Kubernetes", "AWS", "Azure", "Firebase"],
  },
  {
    title: "Support & Maintenance",
    description: "Continuous improvement and client support",
    icon: LifeBuoy,
    activities: [
      { label: "Provide ongoing client support", icon: Headphones },
      { label: "Maintain the live product", icon: Wrench },
      { label: "Deliver continuous improvements", icon: RefreshCw },
      { label: "Support your product as needs evolve", icon: TrendingUp },
    ],
    deliverables: [
      { label: "Ongoing client support", icon: Headset },
      { label: "Continuous improvements", icon: RefreshCw },
    ],
  },
];

/** Named tech stack from the existing site (Audit §3.2), Angular asset name corrected. */
export const techStack: string[] = [
  "React", "Node.js", "Python", "Django", "MongoDB", "AWS", "Azure", "Firebase",
  "Docker", "Kubernetes", "TensorFlow", "Vue", "Electron", "Angular",
];
