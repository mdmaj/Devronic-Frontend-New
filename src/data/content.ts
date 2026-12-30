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
    visual: "/images/project-estate.svg",
    visualAlt: "Abstract visual representing the real estate web platform",
  },
];

/** Exact existing process steps (Audit §3.2). */
export const processSteps: ProcessStep[] = [
  {
    title: "Discovery & Planning",
    description: "We analyze your requirements and create a detailed project roadmap",
  },
  {
    title: "Design & Development",
    description: "Craft UI/UX and build robust scalable systems",
  },
  {
    title: "Testing & Deployment",
    description: "Rigorous QA, launch and monitor",
  },
  {
    title: "Support & Maintenance",
    description: "Continuous improvement and client support",
  },
];

/** Named tech stack from the existing site (Audit §3.2), Angular asset name corrected. */
export const techStack: string[] = [
  "React", "Node.js", "Python", "Django", "MongoDB", "AWS", "Azure", "Firebase",
  "Docker", "Kubernetes", "TensorFlow", "Vue", "Electron", "Angular",
];
