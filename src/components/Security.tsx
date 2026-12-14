
"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  ShieldCheck,
  Terminal,
  Flag,
  LockKeyhole,
  Code2,
  Network,
  CheckCircle2,
} from "lucide-react";
import { securityProjects } from "@/data/security";

const icons = [Flag, LockKeyhole, Code2, Network];

export default function Security() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="security"
      className="bg-[#171717] text-[#F5F3EE]"
    >
      <div className="site-container site-section">

        {/* Section label */}
        <div className="mb-6 flex items-center gap-3">
          <span className="font-mono text-[10px] tracking-widest text-[#A8B49A]">
            05 / CYBERSECURITY
          </span>

          <div className="h-px flex-1 bg-white/15" />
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
          className="grid items-center gap-6 md:grid-cols-[1.2fr_1fr]"
        >
          <div>
            <div className="mb-4 flex items-center gap-2 text-[#A8B49A]">
              <ShieldCheck size={16} />

              <span className="font-mono text-[10px] uppercase tracking-widest">
                Security-focused engineering
              </span>
            </div>

            <h2 className="section-heading">
              Building with
              <br />
              <span className="text-[#A8B49A]">
                security in mind.
              </span>
            </h2>

            <p className="mt-4 max-w-[450px] text-sm leading-relaxed text-white/65">
              My cybersecurity background complements
              my software engineering experience, helping
              me approach development with an understanding
              of vulnerabilities, secure design, and
              defensive practices.
            </p>
          </div>

          {/* Terminal-inspired visual */}
          <div className="overflow-hidden rounded-lg border border-white/10 bg-[#111111]">

            <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.03] px-4 py-3">
              <span className="h-2 w-2 rounded-full bg-[#E36C6C]" />
              <span className="h-2 w-2 rounded-full bg-[#DDBB65]" />
              <span className="h-2 w-2 rounded-full bg-[#83A875]" />

              <span className="ml-3 font-mono text-[10px] text-white/40">
                yara@portfolio:~
              </span>
            </div>

            <div className="space-y-4 p-5 font-mono text-xs leading-relaxed">
              <div>
                <p className="text-[#A8B49A]">
                  $ whoami
                </p>
                <p className="mt-1 text-white/65">
                  Software Engineer
                  <br />
                  Cybersecurity Graduate
                </p>
              </div>

              <div>
                <p className="text-[#A8B49A]">
                  $ cat interests.txt
                </p>
                <p className="mt-1 text-white/65">
                  Web Application Security
                  <br />
                  Offensive Security
                  <br />
                  Secure Software Development
                </p>
              </div>

              <div className="flex items-center gap-2 text-[#A8B49A]">
                <span>$</span>

                <motion.span
                  animate={
                    reduceMotion
                      ? { opacity: 1 }
                      : { opacity: [1, 0, 1] }
                  }
                  transition={{
                    duration: 1.2,
                    repeat: reduceMotion ? 0 : Infinity,
                  }}
                  className="inline-block h-3.5 w-1.5 bg-[#A8B49A]"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Security projects */}
        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {securityProjects.map((project, index) => {
            const Icon = icons[index];

            return (
              <motion.article
                key={project.id}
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
                className="group rounded-md border border-white/10 bg-white/[0.02] p-5 transition-colors duration-300 hover:border-[#A8B49A]/40 hover:bg-white/[0.04]"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-[#A8B49A]">
                    <Icon size={19} strokeWidth={1.5} />
                  </div>

                  <span className="font-mono text-[10px] text-white/35">
                    / {project.number}
                  </span>
                </div>

                <p className="font-mono text-[9px] uppercase tracking-widest text-white/45">
                  {project.category}
                </p>

                <h3 className="mt-2 text-lg font-medium tracking-tight">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  {project.description}
                </p>

                <div className="mt-4 flex items-center gap-2 text-[#A8B49A]">
                  <CheckCircle2 size={14} />

                  <span className="text-xs">
                    {project.achievement}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/15 px-2.5 py-1 text-[10px] text-white/55"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Ethical security note */}
        <div className="mt-8 flex items-start gap-3 border-t border-white/10 pt-5">
          <Terminal
            size={15}
            className="mt-0.5 shrink-0 text-[#A8B49A]"
          />

          <p className="max-w-xl text-xs leading-relaxed text-white/45">
            All security research and penetration testing
            activities were conducted within authorized,
            controlled learning environments.
          </p>
        </div>
      </div>
    </section>
  );
}
