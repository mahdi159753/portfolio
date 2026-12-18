"use client";

import { useState } from "react";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import {
  TIMELINE_DATA,
  UI_COPY,
  type Locale,
  type TimelineItem,
} from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

type FilterType = "all" | TimelineItem["type"];

interface ExperienceSectionProps {
  locale: Locale;
}

export function ExperienceSection({ locale }: ExperienceSectionProps) {
  const [filter, setFilter] = useState<FilterType>("all");
  const copy = UI_COPY[locale].experience;

  const items =
    filter === "all"
      ? TIMELINE_DATA
      : TIMELINE_DATA.filter((item) => item.type === filter);

  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeader
          eyebrow={copy.eyebrow}
          title={copy.title}
          highlight={copy.highlight}
          description={copy.description}
        />

        <div
          role="tablist"
          aria-label="Filter timeline entries"
          className="mb-12 inline-flex gap-1.5 rounded-2xl p-1.5 glass-card self-start md:self-auto"
        >
          {(
            [
              { id: "all", label: copy.filters.all },
              { id: "experience", label: copy.filters.experience },
              { id: "education", label: copy.filters.education },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-medium transition cursor-pointer ${
                  active
                    ? "bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-slate-950 font-semibold shadow-md"
                    : "text-slate-300 hover:bg-white/8 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Vertical Glowing Timeline */}
      <div className="relative space-y-6 before:absolute before:left-5 before:top-4 before:bottom-4 before:w-px before:bg-gradient-to-b before:from-cyan-400/70 before:via-violet-500/60 before:to-fuchsia-500/20 sm:before:left-6">
        {items.map((item) => {
          const isExp = item.type === "experience";
          return (
            <div key={item.id} className="relative pl-14 sm:pl-16">
              <div
                aria-hidden="true"
                className={`absolute left-1 top-6 flex h-9 w-9 items-center justify-center rounded-2xl border shadow-lg sm:left-1.5 ${
                  isExp
                    ? "border-cyan-400/40 bg-slate-950 text-cyan-300 shadow-cyan-500/20"
                    : "border-fuchsia-400/40 bg-slate-950 text-fuchsia-300 shadow-fuchsia-500/20"
                }`}
              >
                {isExp ? (
                  <Briefcase className="h-4 w-4" />
                ) : (
                  <GraduationCap className="h-4 w-4" />
                )}
              </div>

              <div className="glass-card glass-card-interactive rounded-3xl p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-white sm:text-xl">
                      {item.role[locale]}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-300">
                      <span className="font-medium text-cyan-300">
                        {item.organization}
                      </span>
                      <span className="text-white/25">•</span>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                        <MapPin className="h-3 w-3" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <span className="rounded-full border border-white/12 bg-white/6 px-3.5 py-1 font-mono text-xs text-slate-200">
                    {item.period[locale]}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {item.summary[locale]}
                </p>

                <ul className="mt-4 space-y-2 text-xs text-slate-400 sm:text-sm">
                  {item.achievements[locale].map((ach) => (
                    <li key={ach} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-400" />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
