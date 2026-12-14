
"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Mail,
  Phone,
  Code2,
  Download,
  MapPin,
  BriefcaseBusiness,
} from "lucide-react";
import { profile } from "@/data/profile";

const contactLinks = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: "LinkedIn",
    value: "yara-alrasheed03",
    href: profile.linkedin,
    icon: BriefcaseBusiness,
    external: true,
  },
  {
    label: "GitHub",
    value: "@yooryr",
    href: profile.github,
    icon: Code2,
    external: true,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phoneHref}`,
    icon: Phone,
    external: false,
  },
];

export default function Contact() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="border-t border-border"
    >
      <div className="site-container site-section">

        {/* Section label */}
        <div className="mb-6 flex items-center gap-3">
          <span className="font-mono text-[10px] tracking-widest text-muted">
            06 / CONTACT
          </span>

          <div className="h-px flex-1 bg-border" />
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
          {/* Introduction */}
          <div className="grid gap-8 md:grid-cols-2">

            <div>
              <div className="mb-4 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-green-700" />

                <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  Open to opportunities
                </span>
              </div>

              <h2 className="section-heading">
                Let's get in touch
                <span className="text-muted">.</span>
              </h2>

              <p className="mt-4 max-w-[380px] text-sm leading-relaxed text-muted">
                I'm open to full-time opportunities in
                software engineering, artificial intelligence,
                cybersecurity, and technology.
              </p>

              <div className="mt-4 flex items-center gap-2 text-xs text-muted">
                <MapPin size={14} />
                {profile.location}
              </div>

              <a
                href={profile.resume}
                download
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-xs text-background transition-opacity hover:opacity-80"
              >
                <Download size={14} />
                Download résumé
              </a>
            </div>

            {/* Contact links */}
            <div className="grid gap-2.5">
              {contactLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={
                      link.external ? "_blank" : undefined
                    }
                    rel={
                      link.external
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group flex items-center gap-3 rounded-md border border-border p-3.5 transition-colors duration-300 hover:border-muted hover:bg-accent/10"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border">
                      <Icon size={16} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium">
                        {link.label}
                      </p>

                      <p className="mt-0.5 break-all text-xs text-muted">
                        {link.value}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={15}
                      className="shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <footer className="mt-12 flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium">
              © 2026 {profile.name}
            </p>

            <p className="mt-1 text-[11px] text-muted">
              Designed & developed by me.
            </p>
          </div>

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-foreground"
          >
            Back to top
            <ArrowUpRight size={13} />
          </a>
        </footer>
      </div>
    </section>
  );
}
