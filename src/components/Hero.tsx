
"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Code2,
  BriefcaseBusiness,
  Mail,
} from "lucide-react";
import { profile } from "@/data/profile";

const socialLinks = [
  {
    label: "GitHub",
    href: profile.github,
    icon: Code2,
    external: true,
  },
  {
    label: "LinkedIn",
    href: profile.linkedin,
    icon: BriefcaseBusiness,
    external: true,
  },
  {
    label: "Email",
    href: `mailto:${profile.email}`,
    icon: Mail,
    external: false,
  },
];

export default function Hero() {
  const [time, setTime] = useState("");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Riyadh",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    const updateTime = () => {
      setTime(formatter.format(new Date()));
    };

    updateTime();

    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  const reveal = (delay: number) => ({
    initial: {
      opacity: 0,
      y: reduceMotion ? 0 : 20,
    },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduceMotion ? 0 : 0.7,
      delay: reduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <section
      id="home"
      className="site-container relative flex flex-col justify-center pb-10 pt-32 md:pb-14 md:pt-36"
    >
      {/* Availability */}
      <motion.div
        {...reveal(0.1)}
        className="mb-6 flex items-center gap-2.5"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-600 opacity-40 motion-reduce:animate-none" />

          <span className="relative inline-flex h-2 w-2 rounded-full bg-green-700" />
        </span>

        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          Available for opportunities
        </span>
      </motion.div>

      {/* Name */}
      <div className="overflow-hidden pb-2">
        <motion.h1
          {...reveal(0.2)}
          className="hero-heading"
        >
          {profile.name}
          <span className="text-muted">.</span>
        </motion.h1>
      </div>

      {/* Introduction */}
      <motion.div
        {...reveal(0.35)}
        className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end"
      >
        <div className="max-w-[500px]">
          <p className="mb-3 text-lg font-medium tracking-tight md:text-xl">
            {profile.role}.
          </p>

          <p className="text-sm leading-relaxed text-muted md:text-base">
            I build software across full-stack development,
            artificial intelligence, and security. Driven by
            curiosity, grounded in engineering.
          </p>
        </div>

        {/* Primary actions */}
        <div className="flex shrink-0 flex-wrap items-center gap-3">
          <a
            href="#work"
            className="group flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-xs text-background transition-transform hover:scale-[1.03]"
          >
            Explore my work

            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:rotate-12"
            />
          </a>

          <a
            href={profile.resume}
            download
            className="group flex items-center gap-2 rounded-full border border-border px-5 py-3 text-xs transition-colors hover:border-foreground"
          >
            Download CV

            <Download
              size={14}
              className="transition-transform group-hover:translate-y-0.5"
            />
          </a>
        </div>
      </motion.div>

      {/* Professional links */}
      <motion.div
        {...reveal(0.45)}
        className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3"
      >
        {socialLinks.map((link) => {
          const Icon = link.icon;

          return (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={
                link.external
                  ? "noopener noreferrer"
                  : undefined
              }
              className="group inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-foreground"
            >
              <Icon size={14} />

              {link.label}

              <ArrowUpRight
                size={11}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          );
        })}
      </motion.div>

      {/* Location and scroll indicator */}
      <motion.div
        {...reveal(0.55)}
        className="mt-8 flex items-center justify-between gap-4 border-t border-border pt-4"
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-wider text-muted">
          <span>{profile.location}</span>
          <span>{time ? `${time} AST` : "AST"}</span>
        </div>

        <a
          href="#work"
          aria-label="Scroll to selected work"
          className="flex items-center gap-2 text-[11px] text-muted"
        >
          <span className="hidden sm:inline">
            Scroll to explore
          </span>

          <motion.span
            animate={reduceMotion ? {} : { y: [0, 4, 0] }}
            transition={{
              duration: 2,
              repeat: reduceMotion ? 0 : Infinity,
            }}
          >
            <ArrowDown size={15} />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}
