"use client";

import { useState } from "react";
import {
  ArrowRight,
  Code2,
  Cpu,
  Download,
  FileText,
  MapPin,
  Sparkles,
} from "lucide-react";
import {
  SHARED_PROFILE,
  SOCIAL_LINKS,
  UI_COPY,
  type Locale,
} from "@/data/portfolio";
import { SocialIcon } from "./SocialIcon";

interface HeroSectionProps {
  locale: Locale;
  onOpenResume: () => void;
}

export function HeroSection({ locale, onOpenResume }: HeroSectionProps) {
  const copy = UI_COPY[locale].hero;
  const cvHref = SHARED_PROFILE.cvFiles[locale];
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-y * 10).toFixed(2)),
      rotateY: Number((x * 12).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <section
      id="hero"
      className="relative mx-auto flex min-h-screen max-w-6xl items-center px-4 pt-28 pb-16 sm:px-6"
    >
      <div className="grid w-full items-center gap-12 lg:grid-cols-12">
        {/* Left Column */}
        <div className="lg:col-span-7 space-y-7">
          <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full px-4 py-1.5 glass-pill text-xs font-medium text-slate-200">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span>{copy.availability}</span>
            <span className="text-white/25">•</span>
            <span className="inline-flex items-center gap-1 text-slate-400">
              <MapPin className="h-3 w-3 text-cyan-400" />
              {copy.location}
            </span>
          </div>

          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300/90">
              {SHARED_PROFILE.fullName} — {copy.role}
            </p>
            <h1 className="text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-[3.85rem]">
              {copy.headlinePrefix}{" "}
              <span className="text-gradient-vibrant">
                {copy.headlineGradient}
              </span>{" "}
              {copy.headlineSuffix}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {copy.tagline}
            </p>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-xl shadow-fuchsia-500/20 transition-all hover:scale-[1.02] hover:brightness-110"
            >
              {copy.exploreProjects}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href={cvHref}
              download
              className="inline-flex items-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold text-white glass-card transition hover:border-cyan-400/50 hover:bg-white/10"
            >
              <Download className="h-4 w-4 text-cyan-400" />
              {copy.downloadCv}
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/12 bg-white/[0.03] px-4 py-3.5 text-sm font-medium text-slate-300 transition hover:border-fuchsia-400/40 hover:text-white cursor-pointer"
            >
              <FileText className="h-4 w-4 text-fuchsia-400" />
              {copy.previewCv}
            </button>
          </div>

          {/* Social Pills */}
          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target={social.icon === "mail" ? undefined : "_blank"}
                rel={social.icon === "mail" ? undefined : "noreferrer"}
                aria-label={social.name}
                className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-300 glass-pill transition hover:-translate-y-0.5 hover:border-white/30 hover:text-white"
              >
                <SocialIcon icon={social.icon} className="h-3.5 w-3.5 text-cyan-300" />
                <span>{social.name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Right Column: Interactive 3D Glass Identity Card */}
        <div
          className="lg:col-span-5"
          onMouseMove={handleMouseMove}
          onMouseLeave={resetTilt}
          style={{ perspective: "1100px" }}
        >
          <div
            className="relative rounded-3xl p-6 sm:p-7 glass-card transition-transform duration-200 ease-out"
            style={{
              transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 -right-6 h-28 w-28 rounded-full bg-fuchsia-500/30 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-6 -left-6 h-28 w-28 rounded-full bg-cyan-400/25 blur-2xl"
            />

            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div className="flex items-center gap-3.5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-violet-500 to-fuchsia-500 font-mono text-base font-bold text-slate-950 shadow-lg shadow-violet-500/30">
                  {SHARED_PROFILE.initials}
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">
                    {SHARED_PROFILE.fullName}
                  </h2>
                  <p className="text-xs text-slate-400">{copy.role}</p>
                </div>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-fuchsia-400/30 bg-fuchsia-500/15 px-3 py-1 font-mono text-[11px] font-medium text-fuchsia-200">
                <Sparkles className="h-3 w-3" />
                ESPRIT
              </span>
            </div>

            {/* Code snippet aesthetic */}
            <div className="my-5 rounded-2xl border border-white/10 bg-slate-950/65 p-4 font-mono text-xs leading-relaxed text-slate-300">
              <div className="mb-2 flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 text-[10px] text-slate-500">
                  mahdi.architecture.ts
                </span>
              </div>
              <p>
                <span className="text-fuchsia-400">const</span>{" "}
                <span className="text-cyan-300">engineer</span> = &#123;
              </p>
              <p className="pl-4">
                stack:{" "}
                <span className="text-emerald-300">&quot;Spring Boot 3 + Angular 17&quot;</span>,
              </p>
              <p className="pl-4">
                ai:{" "}
                <span className="text-emerald-300">&quot;Llama 3.3, RAG, pgvector&quot;</span>,
              </p>
              <p className="pl-4">
                devops:{" "}
                <span className="text-amber-300">&quot;Docker, K8s, Jenkins&quot;</span>
              </p>
              <p>&#125;;</p>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-center">
                <div className="text-xl font-bold text-white">
                  {SHARED_PROFILE.stats.internships}
                </div>
                <div className="text-[11px] text-slate-400">
                  {copy.statsLabels.internships}
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-center">
                <div className="text-xl font-bold text-cyan-300">
                  {SHARED_PROFILE.stats.projectsShipped}
                </div>
                <div className="text-[11px] text-slate-400">
                  {copy.statsLabels.projects}
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-center">
                <div className="text-xl font-bold text-fuchsia-300">
                  {SHARED_PROFILE.stats.certifications}
                </div>
                <div className="text-[11px] text-slate-400">
                  {copy.statsLabels.certs}
                </div>
              </div>
            </div>

            {/* Bottom floating badges */}
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/25 bg-cyan-400/10 px-3 py-1.5 text-xs font-medium text-cyan-200">
                <Code2 className="h-3.5 w-3.5" />
                {copy.badges[0]}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-violet-400/25 bg-violet-400/10 px-3 py-1.5 text-xs font-medium text-violet-200">
                <Cpu className="h-3.5 w-3.5" />
                {copy.badges[1]}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
