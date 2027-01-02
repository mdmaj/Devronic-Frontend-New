import { Eyebrow } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ProjectShowcase from "./ProjectShowcase";
import { projects } from "@/data/content";

/** Premium studio portfolio: large asymmetric showcases, parallax imagery. */
export default function FeaturedProjects() {
  return (
    <section id="projects" className="relative overflow-hidden bg-canvas py-14 sm:py-16 lg:py-20">
      <p aria-hidden className="pointer-events-none absolute right-0 top-10 select-none font-display text-[15vw] font-bold uppercase leading-none text-ghost/[0.035]">
        Work
      </p>
      <div className="container relative">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Reveal>
            <Eyebrow>Selected work</Eyebrow>
            <h2 className="mt-5 type-h2 text-strong">
              Featured{" "}
              <span className="bg-gradient-to-r from-accent to-highlight bg-clip-text text-transparent">projects</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-sm type-lead text-ink">
              Showcasing our latest innovations and successful client solutions.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 space-y-16 lg:mt-16 lg:space-y-20">
          {projects.map((p, i) => (
            <ProjectShowcase key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
