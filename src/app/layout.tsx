import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { SHARED_PROFILE, UI_COPY } from "@/data/portfolio";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: `${SHARED_PROFILE.fullName} — ${UI_COPY.en.hero.role}`,
  description: UI_COPY.en.hero.tagline,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col selection:bg-fuchsia-500/30 selection:text-white">
        {/* Ambient Aurora Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="bg-grid-pattern absolute inset-0 opacity-60" />
          <div className="animate-float-slow absolute -top-40 -left-32 h-[34rem] w-[34rem] rounded-full bg-fuchsia-600/20 blur-[130px]" />
          <div className="animate-float-reverse absolute top-1/4 -right-36 h-[36rem] w-[36rem] rounded-full bg-cyan-500/18 blur-[140px]" />
          <div className="animate-float-slow absolute -bottom-48 left-1/3 h-[32rem] w-[32rem] rounded-full bg-violet-600/20 blur-[140px]" />
        </div>

        {children}
      </body>
    </html>
  );
}
