"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Layers, X } from "lucide-react";
import {
  PROJECTS_DATA,
  UI_COPY,
  type Locale,
  type Project,
  type ProjectCategory,
} from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import { GitHubIcon } from "./SocialIcon";

const PROJECT_CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Full-Stack & AI",
  "Full-Stack",
  "Mobile & DevOps",
];

interface ProjectsSectionProps {
  locale: Locale;
}

export function ProjectsSection({ locale }: ProjectsSectionProps) {
  const [category, setCategory] = useState<"All" | ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const copy = UI_COPY[locale].projects;

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject]);

  const projects =
    category === "All"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === category);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeader
          eyebrow={copy.eyebrow}
          title={copy.title}
          highlight={copy.highlight}
          description={copy.description}
        />

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-12 inline-flex flex-wrap gap-1.5 rounded-2xl p-1.5 glass-card self-start md:self-auto"
        >
          {PROJECT_CATEGORIES.map((item) => {
            const active = category === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(item)}
                className={`rounded-xl px-3.5 py-2 text-xs font-medium transition cursor-pointer ${
                  active
                    ? "bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-slate-950 font-semibold shadow-md"
                    : "text-slate-300 hover:bg-white/8 hover:text-white"
                }`}
              >
                {item === "All" ? copy.allLabel : item}
              </button>
            );
          })}
        </div>
      </div>

      {/* Project Cards Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.id}
            className="glass-card glass-card-interactive group flex flex-col overflow-hidden rounded-3xl"
          >
            {/* Bespoke Gradient Visual Header */}
            <button
              type="button"
              onClick={() => setActiveProject(project)}
              className={`relative h-48 w-full overflow-hidden bg-gradient-to-br ${project.gradient} p-6 text-left cursor-pointer`}
            >
              <div
                aria-hidden="true"
                className="absolute -right-8 -top-8 h-36 w-36 rounded-full border border-white/20 bg-white/10 blur-[1px] transition-transform duration-500 group-hover:scale-110"
              />
              <div
                aria-hidden="true"
                className="absolute right-12 bottom-4 h-20 w-20 rotate-12 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md transition-transform duration-500 group-hover:rotate-45"
              />

              <div className="relative z-10 flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-white/20 bg-slate-950/50 px-3 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-md">
                    {project.category} • {project.year}
                  </span>
                  {project.featured && (
                    <span className="rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                      {copy.featured}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white sm:text-2xl group-hover:translate-x-1 transition-transform">
                    {project.title[locale]}
                  </h3>
                  <p className="mt-1 text-xs text-slate-200/85">
                    {project.subtitle[locale]}
                  </p>
                </div>
              </div>
            </button>

            {/* Body */}
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="text-sm leading-relaxed text-slate-300">
                  {project.description[locale]}
                </p>

                {/* Metrics Strip */}
                <div className="mt-5 grid grid-cols-3 gap-2.5">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.value}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-2 text-center"
                    >
                      <div className="font-mono text-xs font-bold text-white sm:text-sm">
                        {metric.value}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {metric.label[locale]}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200 cursor-pointer"
                >
                  <Layers className="h-3.5 w-3.5" />
                  {copy.caseStudy}
                </button>

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title[locale]} GitHub`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/8 px-3 py-1.5 text-xs font-medium text-white transition hover:border-cyan-400/50 hover:bg-white/14"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  GitHub
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Project Case Study Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="glass-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close project details"
              onClick={() => setActiveProject(null)}
              className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/6 text-slate-300 hover:bg-white/12 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex rounded-full border border-white/15 bg-white/8 px-3 py-1 font-mono text-xs text-cyan-300">
              {activeProject.category} • {activeProject.year}
            </span>

            <h3
              id="project-modal-title"
              className="mt-3 text-2xl font-bold text-white sm:text-3xl"
            >
              {activeProject.title[locale]}
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              {activeProject.subtitle[locale]}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-slate-200 sm:text-base">
              {activeProject.description[locale]}
            </p>

            <div className="mt-6 space-y-3">
              <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                {copy.highlightsTitle}
              </h4>
              <ul className="space-y-2.5">
                {activeProject.highlights[locale].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {activeProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-xl border border-white/12 bg-white/6 px-3 py-1 font-mono text-xs text-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
              <a
                href={activeProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:brightness-110"
              >
                <GitHubIcon className="h-4 w-4" />
                {copy.sourceCode}
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
