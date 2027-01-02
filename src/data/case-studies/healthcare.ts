import {
  Accessibility,
  BrainCircuit,
  CalendarCheck,
  ClipboardList,
  HeartPulse,
  LayoutDashboard,
  Lock,
  MessageSquare,
  MonitorSmartphone,
  ShieldCheck,
  Stethoscope,
  Unplug,
  Users,
} from "lucide-react";
import type { IndustryCaseStudy } from "@/types";

/**
 * Healthcare industry capability page.
 * No completed Healthcare client project or outcome data is published on the
 * existing site, so this content is framed as a proposed solution capability.
 */
export const healthcareCaseStudy: IndustryCaseStudy = {
  slug: "healthcare",
  index: "02",
  name: "Healthcare",
  heroTitle: "Healthcare technology, designed around",
  heroAccent: "the patient.",
  heroLead:
    "Digital healthcare platforms, patient experiences and healthcare technology — approached with clarity, accessibility and trust in mind.",
  overviewTitle: "Healthcare software has to feel simple, even when the system behind it is not.",
  overview: [
    "Healthcare platforms connect patients, providers and administrative teams. Every interaction needs to be clear, private and easy to complete, often under time pressure.",
    "Devronic's Healthcare capability spans digital healthcare platforms, patient experiences and healthcare technology. We focus on understandable interfaces, dependable architecture and workflows that reduce friction for the people using them.",
    "This page outlines our proposed approach and solution capability. Where verified project work is available, we publish it separately rather than presenting a capability as a completed client case study.",
  ],
  focus: ["Digital healthcare", "Patient experiences", "Healthcare technology"],
  challenges: [
    {
      title: "Fragmented patient journeys",
      description:
        "Appointments, records, communication and follow-up can sit in disconnected tools, leaving patients to repeat information and navigate unclear steps.",
      icon: Unplug,
    },
    {
      title: "Complex administrative workflows",
      description:
        "Scheduling, intake and coordination can depend on manual handoffs and spreadsheets that are hard to read and keep in sync.",
      icon: ClipboardList,
    },
    {
      title: "Trust and privacy expectations",
      description:
        "Healthcare users need clear interfaces and careful handling of sensitive information at every step of the experience.",
      icon: ShieldCheck,
    },
    {
      title: "Accessibility across devices and abilities",
      description:
        "Patients have varied devices, connections and accessibility needs, making inclusive interface design essential.",
      icon: Accessibility,
    },
  ],
  solutionsNote:
    "Proposed approaches that we would scope and validate with your team. These describe solution capability — not completed client implementations or clinical claims.",
  solutions: [
    {
      title: "Patient-facing digital platforms",
      description:
        "Web and mobile experiences that help patients find information, manage appointments and complete forms with less friction.",
      icon: HeartPulse,
      deliverables: [
        "Patient portals and dashboards",
        "Appointment scheduling flows",
        "Intake and form experiences",
      ],
    },
    {
      title: "Digital healthcare experiences",
      description:
        "Clear, accessible interfaces for services, care information and patient communication across devices.",
      icon: MonitorSmartphone,
      deliverables: [
        "Accessible responsive UI",
        "Patient communication views",
        "Service discovery and navigation",
      ],
    },
    {
      title: "Healthcare operations platforms",
      description:
        "Custom internal tools that bring scheduling, records overview and team coordination into one place.",
      icon: Stethoscope,
      deliverables: [
        "Role-based staff dashboards",
        "Scheduling and task views",
        "Status and reporting summaries",
      ],
    },
    {
      title: "AI-assisted support, carefully scoped",
      description:
        "Optional AI features such as conversational navigation or information retrieval, designed with human oversight and clear boundaries.",
      icon: BrainCircuit,
      deliverables: [
        "Conversational wayfinding",
        "Smart search over content",
        "Workflow assistance",
      ],
    },
  ],
  capabilities: [
    {
      title: "Patient portals",
      description:
        "Clear, responsive interfaces for patient access to services, appointments and information.",
      icon: Users,
    },
    {
      title: "Appointment and intake flows",
      description:
        "Structured booking, scheduling and form-completion experiences with clear states and feedback.",
      icon: CalendarCheck,
    },
    {
      title: "Clinical and admin dashboards",
      description:
        "Role-based views for staff coordination, task visibility and operational overview.",
      icon: LayoutDashboard,
    },
    {
      title: "Accessible interface design",
      description:
        "Design and build choices that consider keyboard use, readability and device variety.",
      icon: Accessibility,
    },
    {
      title: "Secure platform foundations",
      description:
        "Architecture and access patterns scoped to your data and compliance requirements.",
      icon: Lock,
    },
    {
      title: "Patient communication touchpoints",
      description:
        "Clear messaging and notification surfaces that keep patients informed at the right moment.",
      icon: MessageSquare,
    },
  ],
  approach: {
    intro:
      "Our delivery process stays consistent across industries. For Healthcare, we place extra emphasis on accessibility, role-based workflows and clear communication at every step.",
    emphasis: ["Accessible patient UX", "Role-based workflows", "Careful data handling"],
  },
  proof: {
    kind: "capability-only",
    label: "Proposed solution capability",
    eyebrow: "Evidence and outcomes",
    heading: "Solution capability, not a completed case study.",
    note: "Devronic has not published a completed Healthcare client project or verified outcome metrics on this site. This page therefore presents an industry solution capability and proposed approach — not a delivered client case study. Related verified work from other Devronic projects is available through our services pages.",
  },
  relatedServices: ["websites", "mobile-apps", "ui-ux", "ai-ml"],
  metaTitle: "Healthcare Technology Solutions & Capabilities",
  metaDescription:
    "Devronic's Healthcare capabilities cover digital healthcare platforms, patient experiences and healthcare technology — a proposed technology approach focused on clarity, accessibility and trust.",
};
