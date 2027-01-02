import { Eyebrow } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { techStack } from "@/data/content";

/** Copy derives only from existing site text (Audit §3.2) — no invented proof. */
const reasons = [
  {
    title: "End-to-end capability",
    text: "Websites, mobile apps, AI & ML solutions, graphic design, UI/UX and AI-generated video — one team across your product's lifecycle.",
  },
  {
    title: "AI-driven specialisation",
    text: "Specializing in advanced IT and AI-driven solutions, with practical strategies tailored for the digital age.",
  },
  {
    title: "Structured delivery",
    text: "A structured approach to delivering exceptional results, from discovery and planning through to support and maintenance.",
  },
  {
    title: "Modern foundations",
    text: "We harness the power of modern technologies to build innovative and scalable solutions.",
  },
];

export default function WhyDevronic() {
  return (
    <section className="relative overflow-hidden bg-canvas py-14 sm:py-16 lg:py-20">
      <div className="container grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <Eyebrow>Why choose Devronic</Eyebrow>
              <h2 className="mt-5 type-h2 text-strong">
                One team,
                <span className="block">every layer of</span>
                <span className="block bg-gradient-to-r from-accent to-highlight bg-clip-text text-transparent">your product.</span>
              </h2>
              <p className="mt-6 max-w-md type-lead text-ink">
                Pioneering digital transformation with innovative solutions that drive
                measurable business growth.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-7">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.05}>
              <div className="group grid grid-cols-[auto_1fr] items-baseline gap-6 border-t border-hairline/10 py-9 transition-colors last:border-b hover:bg-mist/70 sm:px-4">
                <span aria-hidden className="font-display text-5xl font-bold leading-none text-outline-navy transition-transform duration-300 group-hover:-translate-y-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="type-h3 text-strong transition-colors group-hover:text-accent">
                    {r.title}
                  </h3>
                  <p className="mt-2 max-w-xl type-body text-ink">{r.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Technology marquee */}
      <Reveal className="mt-12 lg:mt-16">
        <p className="sr-only">Our tech stack: {techStack.join(", ")}</p>
        <div aria-hidden className="overflow-hidden border-y border-hairline/10 py-5">
          <div className="flex w-max animate-marquee-slow whitespace-nowrap motion-reduce:animate-none">
            {[0, 1].map((copy) => (
              <span key={copy} className="flex items-center">
                {techStack.map((t) => (
                  <span key={t} className="flex items-center type-h4 uppercase text-strong/80">
                    <span className="px-7">{t}</span>
                    <span className="text-base text-cyana-500">✦</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
        <p className="container mt-4 type-small text-muted">
          Our Tech Stack — technologies we build with.
        </p>
      </Reveal>
    </section>
  );
}
