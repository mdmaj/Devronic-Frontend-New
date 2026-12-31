"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/** Per-project asymmetric placement on a 12-col grid (desktop). */
const layouts = [
  { visual: "lg:col-span-6", info: "lg:col-span-5 lg:self-center" },
  { visual: "lg:col-span-6 lg:col-start-7", info: "lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:self-center" },
  { visual: "lg:col-span-6 lg:col-start-2", info: "lg:col-span-5 lg:col-start-8 lg:self-center" },
];

export default function ProjectShowcase({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-24, 24]);
  const layout = layouts[index % layouts.length];

  return (
    <article ref={ref} className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      {/* Visual */}
      <div className={cn("relative", layout.visual)}>
        <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] border border-line shadow-lg transition-shadow duration-500 group-hover:shadow-2xl">
          <motion.div style={{ y }} className="absolute inset-0 -top-[8%] h-[116%] w-full will-change-transform">
            <Image
              src={project.visual}
              alt={project.visualAlt}
              fill
              unoptimized={project.visual.endsWith(".svg")}
              sizes="(max-width: 1024px) 100vw, 62vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
            />
          </motion.div>
          <span aria-hidden className="absolute left-5 top-5 rounded-full bg-white/85 px-4 py-1.5 font-display text-sm font-semibold tracking-widest text-navy-800 backdrop-blur">
            {String(index + 1).padStart(2, "0")} / 03
          </span>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View live project: ${project.title} (opens in new tab)`}
              className="absolute bottom-5 right-5 flex h-14 w-14 items-center justify-center rounded-full bg-white text-navy-900 shadow-lg transition-all duration-300 hover:bg-navy-800 hover:text-white"
            >
              <ArrowUpRight className="h-6 w-6 transition-transform duration-300 group-hover:rotate-45" aria-hidden />
            </a>
          )}
        </div>
      </div>

      {/* Info */}
      <div className={cn("relative", layout.info)}>
        <p aria-hidden className="pointer-events-none absolute -top-14 font-display text-[7rem] font-bold leading-none text-navy-800/[0.07]">
          {String(index + 1).padStart(2, "0")}
        </p>
        <p className="relative text-xs font-semibold uppercase tracking-[0.22em] text-royal-600">Featured project</p>
        <h3 className="relative mt-3 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-navy-900 lg:text-[2.6rem]">
          {project.title}
        </h3>
        <p className="relative mt-4 max-w-md text-lg leading-relaxed text-ink">{project.description}</p>
        <ul className="relative mt-6 flex flex-wrap gap-2" aria-label={`Technologies used for ${project.title}`}>
          {project.technologies.map((t) => (
            <li key={t} className="rounded-full border border-navy-100 bg-white px-4 py-1.5 text-sm font-medium text-navy-700 shadow-sm">
              {t}
            </li>
          ))}
        </ul>
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-navy-800 px-7 py-3.5 font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-royal-700"
          >
            View live <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        ) : null}
      </div>
    </article>
  );
}
