import { Award, Cpu, Globe2, Layers, ShieldCheck, Zap } from "lucide-react";
import {
  CERTIFICATIONS_DATA,
  UI_COPY,
  type Locale,
} from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

const PILLAR_STYLES = [
  {
    icon: Layers,
    accent: "text-cyan-300 bg-cyan-400/12 border-cyan-400/25",
  },
  {
    icon: Cpu,
    accent: "text-fuchsia-300 bg-fuchsia-400/12 border-fuchsia-400/25",
  },
  {
    icon: ShieldCheck,
    accent: "text-emerald-300 bg-emerald-400/12 border-emerald-400/25",
  },
  {
    icon: Zap,
    accent: "text-violet-300 bg-violet-400/12 border-violet-400/25",
  },
] as const;

interface AboutSectionProps {
  locale: Locale;
}

export function AboutSection({ locale }: AboutSectionProps) {
  const copy = UI_COPY[locale].about;

  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        highlight={copy.highlight}
        description={copy.description}
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Main Story + Certifications Bento Card */}
        <div className="glass-card glass-card-interactive rounded-3xl p-7 sm:p-8 lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-slate-300">
              <span className="h-2 w-2 rounded-full bg-fuchsia-400" />
              mahdi_profile.{locale}.md
            </div>
            {copy.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-slate-300"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Certifications & Languages */}
          <div className="space-y-4 border-t border-white/10 pt-5">
            <div>
              <div className="mb-2.5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-300">
                <Award className="h-3.5 w-3.5" />
                {copy.certsTitle}
              </div>
              <ul className="space-y-2">
                {CERTIFICATIONS_DATA.map((cert) => (
                  <li
                    key={cert.title.en}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs"
                  >
                    <span className="text-slate-200">{cert.title[locale]}</span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {cert.date[locale]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 mr-1">
                <Globe2 className="h-3.5 w-3.5 text-fuchsia-300" />
                {copy.languagesTitle}:
              </span>
              {copy.languages.map((lang) => (
                <span
                  key={lang.name}
                  className="rounded-lg border border-white/12 bg-white/5 px-2.5 py-1 text-xs text-slate-200"
                >
                  {lang.name}{" "}
                  <span className="text-cyan-300 font-mono text-[11px]">
                    ({lang.level})
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Engineering Pillars Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
          {copy.pillars.map((pillar, index) => {
            const style = PILLAR_STYLES[index];
            const Icon = style.icon;
            return (
              <div
                key={pillar.title}
                className="glass-card glass-card-interactive rounded-3xl p-5 flex flex-col justify-between"
              >
                <div
                  className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl border ${style.accent}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
