"use client";

import { useState } from "react";
import type { Locale } from "@/data/portfolio";
import { AboutSection } from "./AboutSection";
import { ContactSection } from "./ContactSection";
import { ExperienceSection } from "./ExperienceSection";
import { Footer } from "./Footer";
import { HeroSection } from "./HeroSection";
import { Navbar } from "./Navbar";
import { ProjectsSection } from "./ProjectsSection";
import { ResumeModal } from "./ResumeModal";
import { SkillsSection } from "./SkillsSection";

export function PortfolioShell() {
  const [locale, setLocale] = useState<Locale>("en");
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <>
      <Navbar
        locale={locale}
        onChangeLocale={setLocale}
        onOpenResume={() => setResumeOpen(true)}
      />
      <main className="flex-1">
        <HeroSection
          locale={locale}
          onOpenResume={() => setResumeOpen(true)}
        />
        <AboutSection locale={locale} />
        <SkillsSection locale={locale} />
        <ProjectsSection locale={locale} />
        <ExperienceSection locale={locale} />
        <ContactSection locale={locale} />
      </main>
      <Footer locale={locale} />
      <ResumeModal
        open={resumeOpen}
        locale={locale}
        onClose={() => setResumeOpen(false)}
      />
    </>
  );
}
