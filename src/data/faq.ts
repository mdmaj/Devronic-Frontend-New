import type { FaqItem } from "@/types";
import { site } from "./site";

/**
 * FAQ copy is derived strictly from facts already published on the site:
 * services (services.ts), process steps & tech stack (content.ts), company
 * facts (site.ts) and the About paragraph. No pricing figures, timelines,
 * guarantees or policies are invented — where the site publishes none,
 * the answer says so and points to the contact channels.
 */
export const faqs: FaqItem[] = [
  {
    question: "What does Devronic do?",
    answer:
      "Devronic Technologies is a software engineering and digital innovation company based in Nagpur, Maharashtra, India. We help businesses turn ideas into intelligent software through six services — Web Development, Mobile App Development, AI & ML Solutions, Graphic Designing, UI/UX Designing and AI-Generated Videos — and we work with businesses worldwide.",
  },
  {
    question: "Do you build websites and mobile apps?",
    answer:
      "Yes. Our Web Development service focuses on modern, scalable and SEO-optimized websites for every business need, while our Mobile App Development service builds high-performance Android and iOS apps with a robust architecture. Our featured work includes a real estate web platform, an AI chatbot and a restaurant management SaaS platform.",
  },
  {
    question: "Can Devronic build custom software and AI-powered solutions?",
    answer:
      "Yes. We build intelligent software tailored to your business, from multi-tenant SaaS platforms to AI and machine learning solutions. Our AI & ML work covers predictive analytics, chatbot integration, image recognition and recommendation engines, and we create AI-generated videos for product demos, social media ads, explainer videos and virtual presenters.",
  },
  {
    question: "What does your development process look like?",
    answer:
      "Every project follows four structured stages: Discovery & Planning, where we analyze your requirements and create a detailed project roadmap; Design & Development, where we craft the UI/UX and build robust, scalable systems; Testing & Deployment, covering rigorous QA, launch and monitoring; and Support & Maintenance, for continuous improvement and client support.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Timelines depend on the scope of the work, the features you need and the complexity of the build, so we don't quote a single fixed duration. During Discovery & Planning we analyze your requirements and prepare a detailed project roadmap. Share your project details with us and we can talk through what's involved.",
  },
  {
    question: "Which technologies do you work with?",
    answer:
      "Our tech stack includes React, Vue, Angular and Electron for front-end and desktop applications; Node.js, Python and Django for back-end development; MongoDB and Firebase for data; AWS, Azure, Docker and Kubernetes for cloud and infrastructure; and TensorFlow for machine learning. We choose the right stack for each project's requirements.",
  },
  {
    question: "Can you build solutions that scale?",
    answer:
      "Yes. We build with scalability in mind at every stage — modern, scalable and SEO-optimized websites, robust scalable systems and high-performance mobile apps with a robust architecture. We also use cloud and container technologies such as AWS, Azure, Docker and Kubernetes to support solutions as they grow.",
  },
  {
    question: "How is pricing handled?",
    answer:
      "Every project is scoped individually, so we don't publish fixed prices. The cost depends on the services you need, the scope of the work and the complexity of the build. Tell us about your project through the contact form, or call or email us, and we'll discuss your requirements and next steps.",
  },
  {
    question: "How do we get started?",
    answer: `Send us a brief through the contact form, call ${site.phoneDisplay} or email ${site.email}. Tell us which service you're interested in, a little about your project and the best way to reach you, and our team will take it from there.`,
  },
  {
    question: "How will we communicate during a project?",
    answer:
      "You work directly with the Devronic team from start to finish. The same team handles discovery, design, development, launch and ongoing support, so your requirements and roadmap stay connected throughout. You can reach us by phone, email or the contact form at any stage.",
  },
  {
    question: "Do you provide maintenance and support after launch?",
    answer:
      "Yes. Support & Maintenance is the final stage of our process — continuous improvement and client support after your product goes live. Testing & Deployment also includes monitoring at launch. If you need changes, improvements or help with a live product, get in touch by phone, email or the contact form.",
  },
];
