const items = [
  "Connectpainters Premium",
  "·",
  "Vetted",
  "·",
  "Certified",
  "·",
  "CA Corporation #C3471330",
  "·",
  "Bilingual office: English / Español",
  "·",
  "Insured for residential & commercial",
  "·",
  "Free in-home estimates",
  "·",
  "Cabinet refinishing specialty",
  "·",
  "Whole-home repaints",
  "·",
  "Family operated since 2012",
];

export default function CertStrip() {
  const repeat = [...items, ...items];
  return (
    <section className="relative border-y border-ink/10 bg-bone-deep/60 py-5 overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-bone-deep via-bone-deep/80 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-bone-deep via-bone-deep/80 to-transparent" />
      <div className="marquee-track flex whitespace-nowrap gap-6">
        {repeat.map((label, idx) => (
          <span
            key={idx}
            className={
              label === "·"
                ? "font-mono text-sm text-copper select-none"
                : "font-mono text-[11px] uppercase tracking-[0.22em] text-ink-soft"
            }
          >
            {label}
          </span>
        ))}
      </div>
    </section>
  );
}
