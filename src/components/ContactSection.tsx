"use client";

import { useState } from "react";
import { Check, Copy, Mail, Phone, Send, Sparkles } from "lucide-react";
import {
  SHARED_PROFILE,
  SOCIAL_LINKS,
  UI_COPY,
  type Locale,
} from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import { SocialIcon } from "./SocialIcon";

interface ContactSectionProps {
  locale: Locale;
}

export function ContactSection({ locale }: ContactSectionProps) {
  const copy = UI_COPY[locale].contact;
  const heroCopy = UI_COPY[locale].hero;
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setError(copy.form.error);
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${SHARED_PROFILE.email}?subject=${encodeURIComponent(
    formState.subject || `Portfolio inquiry from ${formState.name || "visitor"}`
  )}&body=${encodeURIComponent(
    `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
  )}`;

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        highlight={copy.highlight}
        description={copy.description}
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Direct Channels Card */}
        <div className="glass-card rounded-3xl p-7 sm:p-8 lg:col-span-5 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              {heroCopy.availability}
            </div>
            <h3 className="text-2xl font-bold text-white">
              {copy.channelsTitle}
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              {copy.channelsSubtitle}
            </p>
          </div>

          <div className="space-y-3">
            {/* Copy Email Box */}
            <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-4">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                {copy.emailLabel}
              </div>
              <div className="mt-1.5 flex items-center justify-between gap-2">
                <a
                  href={`mailto:${SHARED_PROFILE.email}`}
                  className="truncate text-sm font-medium text-cyan-300 hover:underline"
                >
                  {SHARED_PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(SHARED_PROFILE.email, "email")}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/15 bg-white/8 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/15 cursor-pointer"
                >
                  {copiedField === "email" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      {copy.copied}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      {copy.copy}
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Copy Phone Box */}
            <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-4">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                {copy.phoneLabel}
              </div>
              <div className="mt-1.5 flex items-center justify-between gap-2">
                <a
                  href={`tel:${SHARED_PROFILE.phone.replace(/[^+\d]/g, "")}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-cyan-300"
                >
                  <Phone className="h-3.5 w-3.5 text-fuchsia-300" />
                  {SHARED_PROFILE.phone}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(SHARED_PROFILE.phone, "phone")}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/15 bg-white/8 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/15 cursor-pointer"
                >
                  {copiedField === "phone" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      {copy.copied}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      {copy.copy}
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {SOCIAL_LINKS.filter((s) => s.icon !== "mail").map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="glass-card-interactive flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 hover:border-white/25 hover:bg-white/[0.07]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/8 text-cyan-300">
                  <SocialIcon icon={social.icon} className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-white">
                    {social.name}
                  </div>
                  <div className="truncate text-[11px] text-slate-400">
                    {social.handle}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Interactive Message Form */}
        <div className="glass-card rounded-3xl p-7 sm:p-8 lg:col-span-7">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center space-y-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 text-slate-950 shadow-lg shadow-emerald-500/25">
                <Check className="h-7 w-7" />
              </div>
              <h3 className="text-2xl font-bold text-white">
                {copy.form.readyTitle}
              </h3>
              <p className="max-w-md text-sm text-slate-300">
                {copy.form.readyBody}
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:brightness-110"
                >
                  <Mail className="h-4 w-4" />
                  {copy.form.sendEmailApp}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormState({ name: "", email: "", subject: "", message: "" });
                  }}
                  className="rounded-2xl border border-white/15 bg-white/8 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/14 cursor-pointer"
                >
                  {copy.form.writeAnother}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    {copy.form.name}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder={copy.form.namePlaceholder}
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="w-full rounded-2xl border border-white/12 bg-slate-950/55 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    {copy.form.email}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="w-full rounded-2xl border border-white/12 bg-slate-950/55 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  {copy.form.subject}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder={copy.form.subjectPlaceholder}
                  value={formState.subject}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, subject: e.target.value }))
                  }
                  className="w-full rounded-2xl border border-white/12 bg-slate-950/55 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  {copy.form.message}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  placeholder={copy.form.messagePlaceholder}
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, message: e.target.value }))
                  }
                  className="w-full resize-none rounded-2xl border border-white/12 bg-slate-950/55 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                />
              </div>

              {error && (
                <p className="rounded-xl border border-rose-400/30 bg-rose-500/15 px-3.5 py-2 text-xs text-rose-200">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-fuchsia-500/20 transition hover:brightness-110 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                {copy.form.submit}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
