
import { projects } from "@/data/projects";
import { caseStudies } from "@/data/case-studies";
import { projectMedia } from "@/data/project-media";

import ProjectCover from "@/components/ProjectCover";
import ProjectGallery from "@/components/ProjectGallery";
import ProjectVideo from "@/components/ProjectVideo";

import { notFound } from "next/navigation";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowUpRight,
  ArrowRight,
  Code2,
  Check,
} from "lucide-react";

import type { Metadata } from "next";

type Props = {
  params: Promise<{ id: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  if (!project) return {};

  return {
    title: `${project.title} — Yara Alrasheed`,
    description: project.description,
  };
}

export default async function ProjectPage({
  params,
}: Props) {
  const { id } = await params;

  const project = projects.find((p) => p.id === id);
  const study = caseStudies[id];
  const media = projectMedia[id];

  if (!project || !study) {
    notFound();
  }

  const index = projects.findIndex((p) => p.id === id);
  const nextProject =
    projects[(index + 1) % projects.length];

  return (
    <main className="site-container">

      {/* Navigation */}
      <header className="flex items-center justify-between border-b border-border py-5">
        <Link
          href="/#work"
          className="group flex items-center gap-2 text-xs text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft
            size={16}
            className="transition-transform group-hover:-translate-x-1"
          />

          Back to projects
        </Link>

        <Link
          href="/"
          aria-label="Yara Alrasheed homepage"
          className="text-2xl font-semibold tracking-tighter"
        >
          ya<span className="text-muted">.</span>
        </Link>
      </header>

      {/* Project introduction */}
      <section className="py-10 md:py-16">
        <div className="mb-5 flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-muted">
          <span>
            Case study / {String(index + 1).padStart(2, "0")}
          </span>

          <span className="h-1 w-1 rounded-full bg-muted" />

          <span>{project.category}</span>
        </div>

        <h1 className="text-[clamp(3rem,7vw,6rem)] font-medium leading-none tracking-[-0.06em]">
          {project.title}
          <span className="text-muted">.</span>
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-xl">
          {project.description}
        </p>

        {/* Project details */}
        <div className="mt-8 grid grid-cols-2 gap-5 border-t border-border pt-5 md:grid-cols-4">
          {[
            { label: "Role", value: study.role },
            { label: "Project type", value: study.type },
            { label: "Year", value: project.year },
            { label: "Status", value: project.status },
          ].map((item) => (
            <div key={item.label}>
              <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-muted">
                {item.label}
              </p>

              <p className="text-sm font-medium">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Visual project cover */}
      <section className="relative isolate aspect-[4/3] overflow-hidden rounded-lg md:aspect-[16/10]">
        <ProjectCover
          projectId={project.id}
          title={project.title}
          category={project.category}
          color={project.color}
          textColor={project.textColor}
        />
      </section>

      {/* Case study content */}
      <div className="mx-auto max-w-[960px] py-10 md:py-16">

        {/* Overview */}
        <section className="grid gap-4 border-t border-border py-8 md:grid-cols-[1fr_2fr] md:gap-10">
          <div>
            <p className="mb-2 font-mono text-[10px] text-muted">
              01 /
            </p>

            <h2 className="section-heading">
              Overview.
            </h2>
          </div>

          <p className="text-sm leading-relaxed text-muted md:text-base">
            {study.overview}
          </p>
        </section>

        {/* Product demonstration */}
        {media?.video && (
          <ProjectVideo
            video={media.video}
            color={project.color}
            textColor={project.textColor}
          />
        )}

        {/* Challenge and approach */}
        {[
          {
            number: "02",
            title: "The challenge.",
            text: study.challenge,
          },
          {
            number: "03",
            title: "The approach.",
            text: study.approach,
          },
        ].map((section) => (
          <section
            key={section.number}
            className="grid gap-4 border-t border-border py-8 md:grid-cols-[1fr_2fr] md:gap-10"
          >
            <div>
              <p className="mb-2 font-mono text-[10px] text-muted">
                {section.number} /
              </p>

              <h2 className="section-heading">
                {section.title}
              </h2>
            </div>

            <p className="text-sm leading-relaxed text-muted md:text-base">
              {section.text}
            </p>
          </section>
        ))}

        {/* Personal contributions */}
        <section className="border-t border-border py-10">
          <p className="mb-2 font-mono text-[10px] text-muted">
            04 /
          </p>

          <h2 className="section-heading">
            My contributions.
          </h2>

          <div className="mt-6">
            {study.contributions.map((contribution, i) => (
              <div
                key={contribution}
                className="flex items-start gap-4 border-b border-border py-4"
              >
                <span className="mt-0.5 font-mono text-[10px] text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <p className="flex-1 text-sm leading-relaxed">
                  {contribution}
                </p>

                <Check
                  size={15}
                  className="mt-0.5 shrink-0 text-muted"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="border-t border-border py-10">
          <p className="mb-2 font-mono text-[10px] text-muted">
            05 /
          </p>

          <h2 className="section-heading">
            Key features.
          </h2>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {study.features.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-3 rounded-md border border-border p-4 transition-colors hover:bg-accent/10"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />

                <span className="text-sm">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive screenshot gallery */}
        {media && (
          <ProjectGallery
            media={media}
            title={project.title}
            color={project.color}
          />
        )}

        {/* Technical architecture */}
        <section className="border-t border-border py-10">
          <p className="mb-2 font-mono text-[10px] text-muted">
            06 /
          </p>

          <h2 className="section-heading">
            Technical architecture.
          </h2>

          <div className="mt-6 overflow-hidden rounded-lg bg-[#171717] text-[#F5F3EE]">

            {/* Terminal header */}
            <div className="flex items-center gap-1.5 border-b border-white/10 px-5 py-3">
              <span className="h-2 w-2 rounded-full bg-[#E36C6C]" />
              <span className="h-2 w-2 rounded-full bg-[#DDBB65]" />
              <span className="h-2 w-2 rounded-full bg-[#83A875]" />

              <span className="ml-3 font-mono text-[10px] text-white/40">
                architecture.txt
              </span>
            </div>

            <div className="p-6 md:p-8">
              <p className="mb-4 font-mono text-[10px] tracking-widest text-[#A8B49A]">
                SYSTEM OVERVIEW
              </p>

              <p className="whitespace-pre-wrap break-words font-mono text-xs leading-loose text-white/80 md:text-sm">
                {study.architecture}
              </p>
            </div>
          </div>

          {/* Technology stack */}
          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border px-3 py-1.5 text-xs text-muted"
              >
                {tech}
              </span>
            ))}
          </div>

          {study.github && (
            <a
              href={study.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-xs text-background transition-opacity hover:opacity-80"
            >
              <Code2 size={15} />

              View repository

              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          )}
        </section>
      </div>

      {/* Next project */}
      <Link
        href={`/projects/${nextProject.id}`}
        className="group block border-t border-border py-10 md:py-14"
      >
        <p className="mb-4 font-mono text-[10px] uppercase tracking-widest text-muted">
          Up next / Selected work
        </p>

        <div className="flex items-center justify-between gap-6">
          <div>
            <h2 className="text-[clamp(2rem,5vw,4rem)] font-medium leading-tight tracking-[-0.05em]">
              {nextProject.title}
            </h2>

            <p className="mt-2 text-xs text-muted">
              {nextProject.category}
            </p>
          </div>

          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border transition-colors group-hover:bg-foreground group-hover:text-background md:h-16 md:w-16">
            <ArrowRight
              size={24}
              className="transition-transform group-hover:translate-x-1"
            />
          </span>
        </div>
      </Link>

      {/* Footer */}
      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border py-5 text-xs text-muted">
        <span>© 2026 Yara Alrasheed</span>

        <Link
          href="/#work"
          className="transition-colors hover:text-foreground"
        >
          All projects
        </Link>
      </footer>
    </main>
  );
}
