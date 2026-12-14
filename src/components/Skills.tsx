
"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  Code2,
  Layers,
  Database,
  ShieldCheck,
  Award,
} from "lucide-react";
import {
  skillGroups,
  certifications,
} from "@/data/skills";

const icons = [
  Code2,
  Layers,
  Database,
  ShieldCheck,
];

export default function Skills() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="border-t border-border"
    >
      <div className="site-container site-section">

        {/* Section label */}
        <div className="mb-6 flex items-center gap-3">
          <span className="font-mono text-[10px] tracking-widest text-muted">
            04 / TECHNICAL TOOLKIT
          </span>

          <div className="h-px flex-1 bg-border" />
        </div>

        {/* Introduction */}
        <motion.div
          initial={
            reduceMotion ? false : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
          }}
        >
          <h2 className="section-heading">
            Skills & credentials
            <span className="text-muted">.</span>
          </h2>

          <p className="mt-3 max-w-[500px] text-sm leading-relaxed text-muted">
            Technologies, tools, and technical knowledge
            developed through hands-on projects,
            academic studies, and professional training.
          </p>
        </motion.div>

        {/* Skills grid */}
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = icons[index];

            return (
              <motion.article
                key={group.id}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 15 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion ? 0 : index * 0.08,
                }}
                className="group rounded-md border border-border p-5 transition-colors duration-300 hover:border-muted hover:bg-accent/5 md:p-6"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md border border-border transition-colors group-hover:bg-accent/20">
                    <Icon size={19} strokeWidth={1.5} />
                  </div>

                  <span className="font-mono text-[10px] text-muted">
                    / {group.number}
                  </span>
                </div>

                <h3 className="text-base font-medium tracking-tight">
                  {group.title}
                </h3>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-border px-2.5 py-1 text-[11px] text-muted transition-colors hover:border-foreground hover:text-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Credentials */}
        <div className="mt-12">
          <div className="mb-4 flex items-center gap-2.5">
            <Award size={19} strokeWidth={1.5} />

            <h3 className="text-lg font-medium tracking-tight">
              Certifications & training
            </h3>
          </div>

          <div className="grid gap-x-8 sm:grid-cols-2">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 10 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                  delay: reduceMotion ? 0 : index * 0.05,
                }}
                className="flex items-start gap-3 border-b border-border py-4"
              >
                <span className="mt-1 font-mono text-[10px] text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <p className="text-sm font-medium">
                    {cert.title}
                  </p>

                  <p className="mt-1 text-xs text-muted">
                    {cert.issuer}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
