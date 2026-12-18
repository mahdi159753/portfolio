"use client";

import { useState } from "react";
import {
  SKILLS_DATA,
  UI_COPY,
  type Locale,
  type SkillCategory,
} from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

const SKILL_CATEGORIES: Array<"All" | SkillCategory> = [
  "All",
  "Backend",
  "Frontend",
  "AI & Data",
  "DevOps & DB",
];

interface SkillsSectionProps {
  locale: Locale;
}

export function SkillsSection({ locale }: SkillsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | SkillCategory
  >("All");
  const copy = UI_COPY[locale].skills;

  const filteredSkills =
    selectedCategory === "All"
      ? SKILLS_DATA
      : SKILLS_DATA.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeader
          eyebrow={copy.eyebrow}
          title={copy.title}
          highlight={copy.highlight}
          description={copy.description}
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mb-12 inline-flex flex-wrap gap-1.5 rounded-2xl p-1.5 glass-card self-start md:self-auto"
        >
          {SKILL_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-xl px-3.5 py-2 text-xs font-medium transition cursor-pointer ${
                  active
                    ? "bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-slate-950 font-semibold shadow-md"
                    : "text-slate-300 hover:bg-white/8 hover:text-white"
                }`}
              >
                {category === "All" ? copy.allLabel : category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredSkills.map((skill) => (
          <div
            key={skill.name}
            className="glass-card glass-card-interactive group rounded-3xl p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  {skill.category}
                </span>
                <h3 className="mt-1 text-lg font-semibold text-white group-hover:text-cyan-200 transition-colors">
                  {skill.name}
                </h3>
              </div>
              <span className="rounded-xl border border-white/12 bg-white/6 px-2.5 py-1 font-mono text-xs font-semibold text-white">
                {skill.level}%
              </span>
            </div>

            <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
              {skill.tagline[locale]}
            </p>

            {/* Proficiency Bar */}
            <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-white/8">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${skill.accent} transition-all duration-700`}
                style={{ width: `${skill.level}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
