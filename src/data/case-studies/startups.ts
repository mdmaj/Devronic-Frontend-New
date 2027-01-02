import {
  Code2,
  GitBranch,
  Layers,
  PenTool,
  RefreshCw,
  Rocket,
  Server,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import { projects } from "@/data/content";
import type { IndustryCaseStudy } from "@/types";

/**
 * Startups industry page.
 * Verified project work is pulled verbatim from data/content.ts:
 * Restaurant Management SaaS Platform, Oceanographic Data Chatbot and
 * Real Estate Web Platform. No outcome metrics or revenue claims are added.
 */
const verifiedStartupProjects = projects;

const verifiedTechnologies = Array.from(
  new Set(verifiedStartupProjects.flatMap((project) => project.technologies)),
);

export const startupsCaseStudy: IndustryCaseStudy = {
  slug: "startups",
  index: "04",
  name: "Startups",
  heroTitle: "Startup products, engineered from",
  heroAccent: "MVP to scale.",
  heroLead:
    "MVP development, product engineering and scalable digital products — with a delivery approach built to validate the product early and evolve it with confidence.",
  heroImage: {
    src: "/assets/services/web-development.avif",
    alt: "Developer workspace with a code editor and a portfolio website on two monitors",
  },
  overviewTitle: "From first release to a product that can grow.",
  overview: [
    "Early-stage products need momentum without accumulating unnecessary technical debt. The first release should answer real questions, while the foundations leave room for the next set of features.",
    "Devronic's Startup capability covers MVP development, product engineering and scalable digital products. We combine product thinking, UI/UX design and full-stack engineering to take an idea from a working first version to a maintainable platform.",
    "Across our published project work we have built a multi-tenant restaurant SaaS platform, an AI oceanographic data chatbot and a real estate web platform. We bring the same engineering foundation to startup teams.",
  ],
  focus: ["MVP development", "Product engineering", "Scalable products"],
  challenges: [
    {
      title: "Turning an idea into a testable MVP",
      description:
        "Defining a focused first release that proves the concept without overbuilding before real feedback arrives.",
      icon: Target,
    },
    {
      title: "Choosing a stack that will not box you in",
      description:
        "Balancing speed of delivery with maintainability, hiring needs and future scale.",
      icon: GitBranch,
    },
    {
      title: "Designing product UX with limited resources",
      description:
        "Creating clear, usable interfaces before a large product or design team is in place.",
      icon: PenTool,
    },
    {
      title: "Shipping, learning and iterating",
      description:
        "Launching reliably, gathering feedback and improving the product in deliberate cycles.",
      icon: RefreshCw,
    },
  ],
  solutionsNote:
    "Proposed approaches that we would scope and validate with your team. These describe solution capability — not guarantees of funding, revenue or performance outcomes.",
  solutions: [
    {
      title: "MVP design and development",
      description:
        "A focused first product release that covers the core user journey and is ready for real feedback.",
      icon: Rocket,
      deliverables: [
        "Scope and feature prioritisation",
        "UI/UX for core flows",
        "Working web or mobile MVP",
      ],
    },
    {
      title: "Product engineering",
      description:
        "Ongoing feature development with maintainable front-end and back-end architecture.",
      icon: Code2,
      deliverables: [
        "Front-end development",
        "API and back-end services",
        "Quality assurance and releases",
      ],
    },
    {
      title: "SaaS and multi-tenant platforms",
      description:
        "Platforms with accounts, roles, dashboards and operational workflows — informed by our restaurant management SaaS project.",
      icon: Server,
      deliverables: [
        "Multi-tenant architecture",
        "Role-based dashboards",
        "Operational workflows",
      ],
    },
    {
      title: "AI and data features",
      description:
        "Optional intelligent features such as conversational interfaces, search or data visualisation, drawn from Devronic's AI and ML capability.",
      icon: Sparkles,
      deliverables: [
        "Conversational interfaces",
        "Data dashboards and maps",
        "Recommendation features",
      ],
    },
  ],
  capabilities: [
    {
      title: "MVP scoping and delivery",
      description:
        "Focused first releases built around the core user journey.",
      icon: Rocket,
    },
    {
      title: "Full-stack web development",
      description:
        "React front-ends, Node.js or Django back-ends and maintainable APIs.",
      icon: Code2,
    },
    {
      title: "Mobile app development",
      description:
        "High-performance Android and iOS apps built with robust architecture.",
      icon: Smartphone,
    },
    {
      title: "UI/UX design",
      description:
        "Engaging, user-centric interfaces designed to support product adoption.",
      icon: PenTool,
    },
    {
      title: "Scalable architecture",
      description:
        "Cloud-ready foundations using technologies such as AWS, Firebase, Docker and Kubernetes, scoped per product.",
      icon: Layers,
    },
    {
      title: "Launch and iteration support",
      description:
        "QA, deployment, monitoring and continuous improvements after launch.",
      icon: TrendingUp,
    },
  ],
  techStack: {
    note: "Technologies used across Devronic's verified published projects shown on this page. The right stack is always scoped to your product's requirements — this is not an exhaustive list.",
    technologies: verifiedTechnologies,
  },
  approach: {
    intro:
      "Our delivery process stays consistent across industries. For startups, we emphasise rapid, focused releases, transparent progress and foundations that can grow after the MVP.",
    emphasis: ["Focused MVP scope", "Fast feedback loops", "Scale-ready foundations"],
  },
  proof: {
    kind: "verified-projects",
    label: "Verified project work",
    eyebrow: "Verified project work",
    heading: "Products we have engineered.",
    note: "These are verified Devronic projects published on this site, including live links where available. No performance metrics, funding outcomes or revenue improvements are published, so none are claimed here.",
    projects: verifiedStartupProjects,
  },
  relatedServices: ["websites", "mobile-apps", "ai-ml", "ui-ux"],
  metaTitle: "Startup MVP Development & Product Engineering",
  metaDescription:
    "Devronic's Startup capabilities cover MVP development, product engineering and scalable digital products — with verified project work across SaaS, AI data and real estate platforms.",
};
