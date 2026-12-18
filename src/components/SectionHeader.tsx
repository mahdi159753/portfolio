interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
}

/** Shared section heading with glowing eyebrow pill and gradient highlight. */
export function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mb-12 max-w-2xl space-y-3">
      <span className="inline-flex items-center rounded-full px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-[0.2em] text-cyan-300 glass-pill">
        {eyebrow}
      </span>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title} <span className="text-gradient-vibrant">{highlight}</span>
      </h2>
      <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
        {description}
      </p>
    </div>
  );
}
