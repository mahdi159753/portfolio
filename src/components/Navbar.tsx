"use client";

import { useEffect, useState } from "react";
import { FileText, Globe, Menu, Sparkles, X } from "lucide-react";
import { SHARED_PROFILE, UI_COPY, type Locale } from "@/data/portfolio";

interface NavbarProps {
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
  onOpenResume: () => void;
}

export function Navbar({
  locale,
  onChangeLocale,
  onOpenResume,
}: NavbarProps) {
  const [activeId, setActiveId] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const copy = UI_COPY[locale].nav;
  const navItems = [
    { id: "about", label: copy.about },
    { id: "skills", label: copy.skills },
    { id: "projects", label: copy.projects },
    { id: "experience", label: copy.journey },
    { id: "contact", label: copy.contact },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const ids = ["about", "skills", "projects", "experience", "contact"];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 ${
          scrolled
            ? "glass-card shadow-2xl shadow-black/50"
            : "border border-white/10 bg-white/[0.03] backdrop-blur-md"
        }`}
      >
        <a
          href="#hero"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-violet-500 to-fuchsia-500 font-mono text-xs font-bold text-slate-950 shadow-lg shadow-fuchsia-500/25 transition-transform duration-300 group-hover:scale-105">
            {SHARED_PROFILE.initials}
          </span>
          <span className="hidden sm:inline">
            {SHARED_PROFILE.firstName}
            <span className="text-slate-400">.dev</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`rounded-xl px-3.5 py-2 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-white/12 text-white shadow-inner"
                      : "text-slate-300 hover:bg-white/6 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Actions + Language Toggle */}
        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-xl border border-white/15 bg-white/5 p-0.5"
          >
            <Globe className="ml-1.5 mr-1 hidden h-3.5 w-3.5 text-cyan-400 sm:inline" />
            {(["en", "fr"] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => onChangeLocale(lang)}
                aria-pressed={locale === lang}
                className={`rounded-lg px-2 py-1 font-mono text-[11px] font-semibold uppercase transition cursor-pointer ${
                  locale === lang
                    ? "bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-slate-950"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/6 px-3.5 py-2 text-xs font-medium text-slate-100 transition hover:border-cyan-400/50 hover:bg-white/12 cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5 text-cyan-400" />
            {copy.resume}
          </button>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 px-3.5 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-violet-500/25 transition hover:brightness-110"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {copy.hireMe}
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-white/5 text-slate-200 hover:bg-white/10 cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl p-4 glass-card md:hidden">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenResume();
            }}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/8 px-4 py-2.5 text-sm font-medium text-white cursor-pointer"
          >
            <FileText className="h-4 w-4 text-cyan-400" />
            {copy.resume}
          </button>
        </div>
      )}
    </header>
  );
}
