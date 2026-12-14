
"use client";

import { motion, useReducedMotion } from "motion/react";
import { experience, education } from "@/data/experience";
import type { ExperienceItem } from "@/data/experience";

function TimelineItem({
  item,
  index,
}: {
  item: ExperienceItem;
  index: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: reduceMotion ? 0 : 0.5,
        delay: reduceMotion ? 0 : index * 0.05,
      }}
      className="group grid gap-3 border-b border-border py-6 md:grid-cols-[220px_1fr] md:gap-8"
    >
      {/* Date and location */}
      <div>
        <p className="font-mono text-[11px] tracking-wide text-muted">
          {item.period}
        </p>

        <p className="mt-1.5 text-xs text-muted">
          {item.location}
        </p>

        {item.current && (
          <div className="mt-2.5 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-green-700" />

            <span className="font-mono text-[9px] uppercase tracking-widest text-muted">
              Current
            </span>
          </div>
        )}
      </div>

      {/* Experience details */}
      <div>
        <h4 className="text-lg font-medium tracking-tight transition-colors group-hover:text-muted md:text-xl">
          {item.role}
        </h4>

        <p className="mt-1 text-sm font-medium">
          {item.organization}
        </p>

        <p className="mt-3 max-w-[650px] text-sm leading-relaxed text-muted">
          {item.description}
        </p>

        {/* Skills and technologies */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {item.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-border px-2.5 py-1 text-[11px] text-muted"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function Experience() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="site-container site-section"
    >
      {/* Section label */}
      <div className="mb-6 flex items-center gap-3">
        <span className="font-mono text-[10px] tracking-widest text-muted">
          03 / MY JOURNEY
        </span>

        <div className="h-px flex-1 bg-border" />
      </div>

      {/* Section introduction */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 0.6,
        }}
      >
        <h2 className="section-heading">
          Experience & education
          <span className="text-muted">.</span>
        </h2>

        <p className="mt-3 max-w-[500px] text-sm leading-relaxed text-muted">
          My professional experience, academic background,
          and continued development across software
          engineering, cybersecurity, and artificial
          intelligence.
        </p>
      </motion.div>

      {/* Professional experience */}
      <div className="mt-10">
        <div className="flex items-center gap-3 border-b border-border pb-3">
          <span className="font-mono text-[10px] text-muted">
            01 /
          </span>

          <h3 className="text-base font-medium">
            Professional experience
          </h3>
        </div>

        {experience.map((item, index) => (
          <TimelineItem
            key={`${item.organization}-${item.role}`}
            item={item}
            index={index}
          />
        ))}
      </div>

      {/* Education and training */}
      <div className="mt-10">
        <div className="flex items-center gap-3 border-b border-border pb-3">
          <span className="font-mono text-[10px] text-muted">
            02 /
          </span>

          <h3 className="text-base font-medium">
            Education & training
          </h3>
        </div>

        {education.map((item, index) => (
          <TimelineItem
            key={`${item.organization}-${item.role}`}
            item={item}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
