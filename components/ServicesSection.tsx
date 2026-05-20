type Service = {
  index: string;
  name: string;
  blurb: string;
  detail: string;
  tags: string[];
  variant: "wide" | "tall" | "med";
};

const services: Service[] = [
  {
    index: "I",
    name: "Interior Repaints",
    blurb:
      "Bedrooms, living rooms, hallways, ceilings — the everyday work that built the business.",
    detail:
      "Plastic and rosin paper down before brushes come out. Crown and base masked clean. Two coats minimum on walls, three on color changes and high-traffic hallways. We leave with vacuum lines on the carpet and the trim line crisp enough that you can see it from the doorway.",
    tags: ["2–3 coats", "Detailed prep", "Smoke / pet odor lockdown"],
    variant: "wide",
  },
  {
    index: "II",
    name: "Exterior Repaints",
    blurb:
      "Stucco, fascia, eaves, garage doors and the bare wood the Valley sun has finished off.",
    detail:
      "We wash, scrape, prime bare patches, and re-caulk before the paint truck shows up. We work around the heat, not through it — exterior coats laid in the wrong hour are exterior coats that fail in the wrong season.",
    tags: ["Pressure wash", "Spot-prime bare wood", "Heat-aware scheduling"],
    variant: "med",
  },
  {
    index: "III",
    name: "Cabinet Refinishing",
    blurb:
      "The house specialty — kitchen and bathroom cabinet doors, drawer fronts, boxes and frames.",
    detail:
      "Every door off, every hinge bagged and labeled. Sand, degrease, prime with a bonding primer, two to three finish coats sprayed in a dust-controlled bay. The result reads as factory-new finish on cabinetry you already own.",
    tags: ["Doors come off", "Bonding primer", "Sprayed finish"],
    variant: "tall",
  },
  {
    index: "IV",
    name: "Bathroom Cabinets",
    blurb:
      "The smaller, higher-traffic sibling of the kitchen — and the room where finish quality shows up daily.",
    detail:
      "Same process as the kitchen, scaled to vanity and linen-cabinet work. We pull doors home to the shop so the bathroom isn't out of service for days on end.",
    tags: ["Off-site spraying", "Hardware reset", "Touch-up kit left behind"],
    variant: "med",
  },
  {
    index: "V",
    name: "Commercial Painting",
    blurb:
      "Offices, retail, and after-hours commercial work scheduled around your customers.",
    detail:
      "We work nights and weekends when the storefront has to open Monday. We coordinate with property managers, building owners, and the people responsible for keeping the lights on while the paint goes up.",
    tags: ["After-hours capable", "PM-friendly", "Single point of contact"],
    variant: "wide",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative px-5 lg:px-10 py-28 lg:py-40"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-12 items-end gap-4 mb-16">
          <div className="col-span-12 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/12 bg-bone-light/80 px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-copper" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-moss-deep">
                03 · The work
              </span>
            </span>
            <h2 className="mt-6 font-display text-[clamp(2rem,5vw,4.4rem)] font-light leading-[1.05] tracking-tight text-ink">
              Five trades the shop is built around.
            </h2>
          </div>
          <p className="col-span-12 lg:col-span-5 text-ink-soft text-[16px] leading-[1.65] lg:pl-6">
            Every line below is something Fernando has done with his own hands
            and trains the crew to do the same way. Anything outside this list,
            we will be honest about and refer you to a specialist we trust.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 lg:gap-5">
          {services.map((s) => {
            const colSpan =
              s.variant === "wide"
                ? "md:col-span-4"
                : s.variant === "tall"
                ? "md:col-span-2 md:row-span-2"
                : "md:col-span-3";
            return (
              <article
                key={s.index}
                className={`${colSpan} bezel-outer group`}
              >
                <div className="bezel-inner flex h-full flex-col p-7 lg:p-8 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-moss-deep group-hover:text-bone-light">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-copper-deep group-hover:text-copper">
                      Service · {s.index}
                    </span>
                    <span className="font-display text-2xl font-light text-ink/30 group-hover:text-bone-light/30">
                      0{s.index === "I" ? 1 : s.index === "II" ? 2 : s.index === "III" ? 3 : s.index === "IV" ? 4 : 5}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl lg:text-3xl font-light leading-tight text-ink group-hover:text-bone-light">
                    {s.name}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-ink-soft group-hover:text-bone-light/80">
                    {s.blurb}
                  </p>
                  <p className="mt-5 text-[13.5px] leading-[1.65] text-ink/65 group-hover:text-bone-light/70">
                    {s.detail}
                  </p>
                  <ul className="mt-auto pt-7 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-ink/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/60 group-hover:border-bone-light/25 group-hover:text-bone-light/70"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
