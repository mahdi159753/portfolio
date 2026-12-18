import { ArrowUp } from "lucide-react";
import {
  SHARED_PROFILE,
  SOCIAL_LINKS,
  UI_COPY,
  type Locale,
} from "@/data/portfolio";
import { SocialIcon } from "./SocialIcon";

const CURRENT_YEAR = 2026;

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const copy = UI_COPY[locale].footer;

  return (
    <footer className="mt-auto border-t border-white/10 bg-slate-950/40 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <div className="text-xs text-slate-400">
          © {CURRENT_YEAR}{" "}
          <span className="font-semibold text-white">
            {SHARED_PROFILE.fullName}
          </span>
          . {copy.builtWith}
        </div>

        <div className="flex items-center gap-2">
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target={social.icon === "mail" ? undefined : "_blank"}
              rel={social.icon === "mail" ? undefined : "noreferrer"}
              aria-label={social.name}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-white/25 hover:text-white"
            >
              <SocialIcon icon={social.icon} className="h-4 w-4" />
            </a>
          ))}

          <a
            href="#hero"
            aria-label="Back to top"
            className="ml-2 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 transition hover:bg-cyan-400/20"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
