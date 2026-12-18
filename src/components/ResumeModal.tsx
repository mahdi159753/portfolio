"use client";

import { useEffect } from "react";
import { Download, Printer, X } from "lucide-react";
import {
  CERTIFICATIONS_DATA,
  PROJECTS_DATA,
  SHARED_PROFILE,
  SKILLS_DATA,
  TIMELINE_DATA,
  UI_COPY,
  type Locale,
} from "@/data/portfolio";

interface ResumeModalProps {
  open: boolean;
  locale: Locale;
  onClose: () => void;
}

export function ResumeModal({ open, locale, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const copy = UI_COPY[locale].resumeModal;
  const heroCopy = UI_COPY[locale].hero;
  const aboutCopy = UI_COPY[locale].about;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        id="printable-resume"
        className="glass-card relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar (hidden when printing) */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 print:hidden">
          <span className="font-mono text-xs uppercase tracking-wider text-cyan-300">
            {copy.eyebrow}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={SHARED_PROFILE.cvFiles[locale]}
              download
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:brightness-110"
            >
              <Download className="h-3.5 w-3.5" />
              {copy.downloadPdf}
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/6 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/12 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              {copy.printPdf}
            </button>
            <button
              type="button"
              aria-label="Close resume"
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/6 text-slate-300 hover:bg-white/12 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Resume Header */}
        <div className="border-b border-white/10 pb-5">
          <h2
            id="resume-modal-title"
            className="text-2xl font-bold text-white print:text-slate-900"
          >
            {SHARED_PROFILE.fullName}
          </h2>
          <p className="text-sm font-medium text-cyan-300 print:text-slate-700">
            {heroCopy.role}
          </p>
          <p className="mt-2 text-xs text-slate-400 print:text-slate-600">
            {heroCopy.location} • {SHARED_PROFILE.email} • {SHARED_PROFILE.phone}
          </p>
        </div>

        {/* Summary */}
        <div className="mt-5">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
            {copy.profileTitle}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300 print:text-slate-700">
            {heroCopy.tagline}
          </p>
        </div>

        {/* Experience & Education */}
        <div className="mt-6 space-y-4">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
            {copy.experienceTitle}
          </h3>
          {TIMELINE_DATA.map((item) => (
            <div key={item.id} className="space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="text-sm font-semibold text-white print:text-slate-900">
                  {item.role[locale]} —{" "}
                  <span className="text-cyan-300 print:text-slate-700">
                    {item.organization}
                  </span>
                </div>
                <span className="font-mono text-xs text-slate-400">
                  {item.period[locale]}
                </span>
              </div>
              <p className="text-xs text-slate-300 print:text-slate-700">
                {item.summary[locale]}
              </p>
            </div>
          ))}
        </div>

        {/* Featured Projects */}
        <div className="mt-6 space-y-2.5">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
            {copy.projectsTitle}
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {PROJECTS_DATA.slice(0, 4).map((proj) => (
              <div
                key={proj.id}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 print:border-slate-300"
              >
                <div className="text-sm font-semibold text-white print:text-slate-900">
                  {proj.title[locale]}
                </div>
                <p className="mt-1 text-xs text-slate-400 print:text-slate-600">
                  {proj.subtitle[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications & Languages */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              {copy.certsTitle}
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs text-slate-300 print:text-slate-700">
              {CERTIFICATIONS_DATA.map((cert) => (
                <li key={cert.title.en}>
                  • {cert.title[locale]} ({cert.date[locale]})
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              {copy.languagesTitle}
            </h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {aboutCopy.languages.map((lang) => (
                <span
                  key={lang.name}
                  className="rounded-lg border border-white/12 bg-white/6 px-2.5 py-1 text-xs text-slate-200 print:border-slate-300 print:text-slate-800"
                >
                  {lang.name} ({lang.level})
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Core Skills */}
        <div className="mt-6">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
            {copy.skillsTitle}
          </h3>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {SKILLS_DATA.map((skill) => (
              <span
                key={skill.name}
                className="rounded-lg border border-white/12 bg-white/6 px-2.5 py-1 font-mono text-xs text-slate-200 print:border-slate-300 print:text-slate-800"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
