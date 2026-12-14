
"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import Link from "next/link";
import ProjectCover from "@/components/ProjectCover";

export default function Projects() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="work"
      className="site-container site-section"
    >
      {/* Section heading */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reduceMotion ? 0 : 0.6 }}
        className="mb-8 md:mb-10"
      >
        <div className="mb-5 flex items-center gap-3">
          <span className="font-mono text-[10px] tracking-widest text-muted">
            01 / PORTFOLIO
          </span>

          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="section-heading">
            Selected work<span className="text-muted">.</span>
          </h2>

          <p className="max-w-[340px] text-sm leading-relaxed text-muted">
            A collection of projects exploring software
            engineering, intelligent systems, and meaningful
            digital experiences.
          </p>
        </div>
      </motion.div>

      {/* Project gallery */}
      <div className="grid grid-cols-1 gap-x-7 gap-y-10 md:grid-cols-2 md:gap-y-12">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={
              reduceMotion ? false : { opacity: 0, y: 20 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: reduceMotion ? 0 : 0.6,
              delay: reduceMotion ? 0 : (index % 2) * 0.1,
            }}
            className="group min-w-0"
          >
            <Link
              href={`/projects/${project.id}`}
              className="block"
            >
              {/* Project preview */}
              <div
                className="relative isolate flex aspect-[4/3] items-center justify-center overflow-hidden rounded-md"
                style={{
                  backgroundColor: project.color,
                  color: project.textColor,
                }}
              >
                {/* Project number */}
                <span className="pointer-events-none absolute left-4 top-4 z-30 font-mono text-[10px] opacity-70">
                  {String(index + 1).padStart(2, "0")}
                  {" / "}
                  {project.year}
                </span>

                {/* Animated project cover */}
                <ProjectCover
                  projectId={project.id}
                  title={project.title}
                  category={project.category}
                  color={project.color}
                  textColor={project.textColor}
                />

                {/* Project arrow */}
                <div className="absolute bottom-4 right-4 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-black backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  <ArrowUpRight size={17} />
                </div>
              </div>

              {/* Project information */}
              <div className="mt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="project-heading transition-colors group-hover:text-muted">
                    {project.title}
                  </h3>

                  <span className="font-mono text-[9px] uppercase tracking-wider text-muted">
                    {project.status}
                  </span>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border px-2.5 py-1 text-[11px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          </motion.article>
        ))}
      </div>

      {/* Gallery footer */}
      <div className="mt-10 flex items-center justify-between gap-4 border-t border-border pt-4">
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
          {String(projects.length).padStart(2, "0")} Selected Projects
        </span>

        <span className="font-mono text-[10px] text-muted">
          2025 — 2026
        </span>
      </div>
    </section>
  );
}
