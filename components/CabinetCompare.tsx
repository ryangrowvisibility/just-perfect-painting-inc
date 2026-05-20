const rows: { label: string; us: string; alt: string }[] = [
  {
    label: "Doors & drawer fronts",
    us: "Pulled off, taken back to a dust-controlled spray bay",
    alt: "Sanded and rolled in place — brush marks and dust embedded",
  },
  {
    label: "Hinges & hardware",
    us: "Bagged, labeled, and reset on the original doors",
    alt: "Painted over or replaced because the labels were lost",
  },
  {
    label: "Primer",
    us: "Bonding primer engineered for factory-finish cabinets",
    alt: "Whatever was open in the truck",
  },
  {
    label: "Finish coats",
    us: "2–3 sprayed coats, fully cured between passes",
    alt: "One coat rolled, second coat skipped to make the schedule",
  },
  {
    label: "Boxes & face frames",
    us: "Brushed in place with the same finish system",
    alt: "Boxes left old, doors painted — a year later the mismatch shows",
  },
  {
    label: "Project window",
    us: "Kitchen out of service for ~5–7 working days",
    alt: "Two days quoted, two weeks delivered",
  },
];

export default function CabinetCompare() {
  return (
    <section
      id="cabinets"
      className="relative px-5 lg:px-10 py-28 lg:py-40 bg-bone-deep/55"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-12 items-end gap-4 mb-12">
          <div className="col-span-12 lg:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/12 bg-bone-light/80 px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-copper" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-moss-deep">
                04 · House specialty
              </span>
            </span>
            <h2 className="mt-6 font-display text-[clamp(2rem,5vw,4.4rem)] font-light leading-[1.05] tracking-tight text-ink">
              Refinish, don&apos;t replace.
              <span className="block italic text-moss-deep">
                For about a third of the price.
              </span>
            </h2>
          </div>
          <p className="col-span-12 lg:col-span-4 lg:pl-6 text-ink-soft text-[16px] leading-[1.65]">
            Most of the kitchens we work in have cabinet boxes in perfectly
            good shape — solid wood, square doors, hardware that still works.
            The finish is what&apos;s tired. That&apos;s a refinish job, not a
            rip-out.
          </p>
        </div>

        <div className="bezel-outer">
          <div className="bezel-inner overflow-hidden p-0">
            {/* Heading row */}
            <div className="grid grid-cols-12 border-b border-ink/10 bg-bone-deep/40">
              <div className="col-span-4 p-5 font-mono text-[10px] uppercase tracking-[0.22em] text-ink/55">
                Detail
              </div>
              <div className="col-span-4 p-5 border-l border-ink/10 font-mono text-[10px] uppercase tracking-[0.22em] text-moss-deep flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-copper" />
                Just Perfect Painting
              </div>
              <div className="col-span-4 p-5 border-l border-ink/10 font-mono text-[10px] uppercase tracking-[0.22em] text-ink/45">
                The fast-and-cheap quote
              </div>
            </div>

            {rows.map((row, idx) => (
              <div
                key={row.label}
                className={`grid grid-cols-12 ${
                  idx % 2 === 0 ? "bg-bone-light" : "bg-bone-light/60"
                }`}
              >
                <div className="col-span-12 md:col-span-4 px-5 py-6 font-display text-lg leading-tight text-ink border-b md:border-b-0 border-ink/8">
                  {row.label}
                </div>
                <div className="col-span-12 md:col-span-4 px-5 py-6 md:border-l border-ink/10 text-[14.5px] leading-[1.55] text-moss-deep border-b md:border-b-0 border-ink/8">
                  <span className="flex items-start gap-2.5">
                    <span className="mt-2 block h-px w-3 bg-copper shrink-0" />
                    {row.us}
                  </span>
                </div>
                <div className="col-span-12 md:col-span-4 px-5 py-6 md:border-l border-ink/10 text-[14.5px] leading-[1.55] text-ink/55 italic">
                  {row.alt}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/55 max-w-md">
            We will tell you when a kitchen needs replacement instead. The
            answer is: not often.
          </p>
          <a
            href="tel:+15597868346"
            className="group inline-flex items-center gap-3 rounded-full bg-moss-deep py-2.5 pl-6 pr-2 text-[15px] font-medium text-bone-light transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-moss-darkest active:scale-[0.98]"
          >
            Get a cabinet estimate
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-copper transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-px">
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-bone-light" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
