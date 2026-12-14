
"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const interests = [
  "Software Engineering",
  "Artificial Intelligence",
  "Cybersecurity",
  "Product Development",
];

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="bg-[#171717] text-[#F5F3EE]"
    >
      <div className="site-container site-section">

        {/* Section label */}
        <div className="mb-8 flex items-center gap-3">
          <span className="font-mono text-[10px] tracking-widest text-[#A8B49A]">
            02 / ABOUT ME
          </span>

          <div className="h-px flex-1 bg-white/15" />
        </div>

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
            Curious by nature.
            <br />
            <span className="text-[#A8B49A]">
              Engineer by choice.
            </span>
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-[1fr_2fr] md:gap-12">

            {/* Personal introduction */}
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">
                A little about me
              </p>

              <p className="mt-3 text-xl font-medium tracking-tight">
                Hi, I'm Yara.
              </p>

              <p className="mt-2 text-sm text-white/60">
                Based in Riyadh, Saudi Arabia.
              </p>

              <p className="mt-1 text-xs text-white/50">
                Arabic & English
              </p>
            </div>

            {/* Biography */}
            <div className="space-y-4 text-sm leading-[1.85] text-white/75 md:text-base">
              <p>
                I'm a software engineer with a bachelor's
                degree in Information Technology,
                specializing in cybersecurity, and hands-on
                experience in full-stack development.
              </p>

              <p>
                My background spans mobile application
                development, backend engineering, machine
                learning, and secure systems.
              </p>

              <p>
                I completed software engineering training
                at Holberton School through Tuwaiq Academy
                and the AI Foundation Program at Apple
                Developer Academy. I'm currently expanding
                my knowledge of offensive security through
                Red Team training.
              </p>

              <p>
                I enjoy understanding how things work and
                turning complex problems into practical,
                thoughtfully engineered products.
              </p>

              {/* Areas of interest */}
              <div className="flex flex-wrap gap-2 pt-3">
                {interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-white/20 px-3 py-1.5 text-[11px] text-white/70"
                  >
                    {interest}
                  </span>
                ))}
              </div>

              <a
                href="#contact"
                className="group mt-4 inline-flex items-center gap-2 border-b border-[#A8B49A]/60 pb-1 text-xs text-[#A8B49A] transition-colors hover:text-white"
              >
                Get in touch

                <ArrowUpRight
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
