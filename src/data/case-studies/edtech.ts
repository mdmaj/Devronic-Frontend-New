import {
  Accessibility,
  BarChart3,
  BookOpen,
  BrainCircuit,
  CalendarCheck,
  ClipboardCheck,
  ClipboardList,
  GraduationCap,
  LayoutDashboard,
  Layers,
  MonitorSmartphone,
  PlayCircle,
  Unplug,
} from "lucide-react";
import type { IndustryCaseStudy } from "@/types";

/**
 * EdTech industry capability page.
 * No completed EdTech client project or outcome data is published on the
 * existing site, so this content is framed as a proposed solution capability.
 */
export const edtechCaseStudy: IndustryCaseStudy = {
  slug: "edtech",
  index: "01",
  name: "EdTech",
  heroTitle: "EdTech, engineered around",
  heroAccent: "how people learn.",
  heroLead:
    "Education platforms, digital learning experiences and education management solutions — designed around the realities of learners, educators and administrators.",
  overviewTitle: "Learning technology that fits the classroom, not the other way around.",
  overview: [
    "Education products carry more than a course catalogue. They connect learners, educators and administrators across content, progress, scheduling and day-to-day operations.",
    "Devronic's EdTech capability covers education platforms, digital learning experiences and education management solutions. We focus on clear structure, accessible interfaces and systems that can grow with your institution or learning business.",
    "This page outlines our proposed approach and solution capability. Where verified project work is available, we publish it separately rather than presenting a capability as a completed client case study.",
  ],
  focus: ["Education platforms", "Digital learning", "Management solutions"],
  challenges: [
    {
      title: "Fragmented learning journeys",
      description:
        "Courses, schedules, assessments and communication often live in separate tools, making it harder for learners and educators to find what they need.",
      icon: Unplug,
    },
    {
      title: "Administrative load",
      description:
        "Enrolment, attendance, scheduling and reporting can depend on manual processes and spreadsheets that are difficult to keep accurate.",
      icon: ClipboardList,
    },
    {
      title: "Learner engagement",
      description:
        "Static content and clunky interfaces make it harder to hold attention and keep learners moving through a structured path.",
      icon: PlayCircle,
    },
    {
      title: "Accessibility and device variety",
      description:
        "Learners arrive on different devices, connections and accessibility needs, so learning experiences need to hold up everywhere.",
      icon: Accessibility,
    },
  ],
  solutionsNote:
    "Proposed approaches that we would scope and validate with your team. These describe solution capability — not completed client implementations.",
  solutions: [
    {
      title: "Unified learning platforms",
      description:
        "A web or mobile platform that brings courses, lessons, progress and learner accounts into one coherent experience.",
      icon: MonitorSmartphone,
      deliverables: [
        "Learner and educator dashboards",
        "Course and content modules",
        "Progress tracking views",
      ],
    },
    {
      title: "Education management systems",
      description:
        "Custom tools for the operational side of education, from enrolment and scheduling through to attendance and reporting views.",
      icon: CalendarCheck,
      deliverables: [
        "Enrolment workflows",
        "Scheduling and attendance tools",
        "Role-based admin views",
      ],
    },
    {
      title: "Digital learning experiences",
      description:
        "Interactive lessons, clear content presentation and responsive interfaces designed around learner attention and accessibility.",
      icon: BookOpen,
      deliverables: [
        "Interactive lesson layouts",
        "Accessible, responsive UI",
        "Media and assessment experiences",
      ],
    },
    {
      title: "AI-assisted learning support",
      description:
        "Optional AI and ML features such as recommendations or conversational support, scoped and validated against real learner needs.",
      icon: BrainCircuit,
      deliverables: [
        "Content recommendations",
        "Conversational Q&A assistant",
        "Search and discovery support",
      ],
    },
  ],
  capabilities: [
    {
      title: "Learner and educator dashboards",
      description:
        "Role-specific views for courses, schedules, progress and everyday academic tasks.",
      icon: LayoutDashboard,
    },
    {
      title: "Course and content management",
      description:
        "Structured modules for lessons, resources and learning paths that are easy to organise and update.",
      icon: Layers,
    },
    {
      title: "Enrolment and scheduling",
      description:
        "Workflows for enrolment, class schedules and attendance, with clear status at each step.",
      icon: CalendarCheck,
    },
    {
      title: "Progress and reporting views",
      description:
        "Readable visual summaries of learner progress and operational activity for staff.",
      icon: BarChart3,
    },
    {
      title: "Accessible interface design",
      description:
        "Responsive layouts designed for desktop, tablet and mobile, with keyboard use and readability considered.",
      icon: GraduationCap,
    },
    {
      title: "Assessment and feedback flows",
      description:
        "Structured assessment experiences with clear instructions, states and feedback across devices.",
      icon: ClipboardCheck,
    },
  ],
  approach: {
    intro:
      "Our delivery process stays consistent across industries. For EdTech, we place extra emphasis on information architecture, accessibility and the needs of both learners and administrators.",
    emphasis: ["Learner-centred UX", "Role-based workflows", "Accessible content"],
  },
  proof: {
    kind: "capability-only",
    label: "Proposed solution capability",
    eyebrow: "Evidence and outcomes",
    heading: "Solution capability, not a completed case study.",
    note: "Devronic has not published a completed EdTech client project or verified outcome metrics on this site. This page therefore presents an industry solution capability and proposed approach — not a delivered client case study. Related verified work from other Devronic projects is available through our services pages.",
  },
  relatedServices: ["websites", "mobile-apps", "ui-ux", "ai-ml"],
  metaTitle: "EdTech Solutions & Capabilities",
  metaDescription:
    "Devronic's EdTech capabilities cover education platforms, digital learning experiences and education management solutions — a proposed technology approach built around learners, educators and administrators.",
};
