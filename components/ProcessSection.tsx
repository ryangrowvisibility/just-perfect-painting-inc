const steps = [
  {
    n: "01",
    title: "The walk-through",
    body:
      "Fernando comes to the house, takes his time, and writes the scope on paper while you point at things. No high-pressure close, no fake deadline.",
  },
  {
    n: "02",
    title: "Written estimate",
    body:
      "You get a line-item quote from the office, in writing, with the materials called out by product name — not 'paint and labor, $X'.",
  },
  {
    n: "03",
    title: "Schedule the work",
    body:
      "Paloma blocks the calendar around your week and the weather. Cabinet doors get a separate pickup window so the kitchen stays usable.",
  },
  {
    n: "04",
    title: "Prep day",
    body:
      "Plastic, rosin paper, masking. Patching, sanding, spot-priming. The day no homeowner ever pays attention to — and the day that decides what the finish coats will look like.",
  },
  {
    n: "05",
    title: "Paint",
    body:
      "Two coats minimum, three on color changes and bright whites. Cabinet doors get sprayed in our dust-controlled bay, not on the kitchen floor.",
  },
  {
    n: "06",
    title: "Walk-back",
    body:
      "Fernando walks the house with you, flashlight in hand, and writes the punch list himself. Whatever he writes down, the crew fixes before they pack out.",
  },
  {
    n: "07",
    title: "Touch-up kit",
    body:
      "We leave a labeled touch-up kit — paint, primer, the brand and the sheen — so two years from now, when a chair dings the wall, you don't have to call us to fix it.",
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="relative px-5 lg:px-10 py-28 lg:py-40"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-12 items-end gap-4 mb-16">
          <div className="col-span-12 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/12 bg-bone-light/80 px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-copper" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-moss-deep">
                05 · The process
              </span>
            </span>
            <h2 className="mt-6 font-display text-[clamp(2rem,5vw,4.4rem)] font-light leading-[1.05] tracking-tight text-ink">
              Seven steps from
              <span className="italic text-moss-deep"> phone call </span>
              to touch-up kit.
            </h2>
          </div>
          <p className="col-span-12 lg:col-span-5 lg:pl-6 text-ink-soft text-[16px] leading-[1.65]">
            We don&apos;t move past a step until it&apos;s done correctly. The
            schedule is honest about that — and the office tells you the next
            step before you ask.
          </p>
        </div>

        <ol className="relative grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
          {/* Vertical line desktop only */}
          <div className="hidden md:block absolute left-1/2 top-0 h-full w-px bg-ink/8 -translate-x-1/2" />
          {steps.map((s, i) => (
            <li
              key={s.n}
              className={`relative ${
                i % 2 === 0 ? "md:pr-10" : "md:pl-10 md:translate-y-12"
              }`}
            >
              <div className="bezel-outer">
                <div className="bezel-inner p-7 lg:p-8">
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-[3.5rem] leading-none font-light text-moss-deep">
                      {s.n}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-copper-deep">
                      Step {parseInt(s.n)} of 7
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-medium leading-tight text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-ink-soft">
                    {s.body}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
