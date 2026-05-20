export default function OwnersSection() {
  return (
    <section
      id="owners"
      className="relative px-5 lg:px-10 py-24 lg:py-32 bg-moss-deep text-bone-light"
    >
      {/* Subtle copper grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--brass) 1px, transparent 1px), linear-gradient(to bottom, var(--brass) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div className="mx-auto max-w-7xl relative">
        <div className="flex items-center justify-between gap-4 flex-wrap pb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-bone-light/15 bg-bone-light/5 px-3 py-1 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-copper" />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone-light/80">
              02 · The family
            </span>
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-bone-light/55">
            On every estimate · since 2012
          </span>
        </div>

        <h2 className="font-display text-[clamp(2rem,5vw,4.4rem)] font-light leading-[1.05] tracking-tight">
          <span className="block">Fernando</span>
          <span className="block italic text-copper font-normal">
            &amp; Paloma Poo.
          </span>
        </h2>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Fernando card */}
          <div className="lg:col-span-7">
            <div className="bezel-outer h-full !bg-bone-light/5 !border-bone-light/12">
              <div className="bezel-inner-dark !bg-moss-darkest h-full p-8 lg:p-10">
                <div className="flex items-start justify-between gap-4 mb-8">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-copper">
                      President · Field
                    </p>
                    <h3 className="mt-2 font-display text-4xl lg:text-5xl font-light tracking-tight">
                      Fernando
                      <span className="block text-bone-light/70 italic text-2xl lg:text-3xl mt-1">
                        Poo-Munoz
                      </span>
                    </h3>
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone-light/35 text-right leading-relaxed">
                    01
                  </div>
                </div>
                <p className="text-bone-light/80 leading-[1.7] text-[15px]">
                  Fernando is the painter on the bucket. He answers the
                  estimate call, walks the property himself, writes the
                  scope in front of the homeowner, and runs the crew through
                  every coat. Over fourteen years he has built a roster of
                  Tulare County customers who will not let anyone else into
                  their kitchens — which is exactly the way he likes it.
                </p>
                <ul className="mt-8 grid grid-cols-2 gap-y-3 gap-x-6 text-[13px]">
                  {[
                    "Cabinet refinishing lead",
                    "Color matching",
                    "Crew training",
                    "On every estimate",
                  ].map((s) => (
                    <li
                      key={s}
                      className="flex items-center gap-2 text-bone-light/85"
                    >
                      <span className="block h-px w-3 bg-copper" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Paloma card */}
          <div className="lg:col-span-5">
            <div className="bezel-outer h-full !bg-bone-light/5 !border-bone-light/12">
              <div className="bezel-inner h-full !bg-bone-light !text-ink p-8 lg:p-10">
                <div className="flex items-start justify-between gap-4 mb-8">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-copper-deep">
                      Vice President · Office
                    </p>
                    <h3 className="mt-2 font-display text-4xl lg:text-5xl font-light tracking-tight text-ink">
                      Paloma
                      <span className="block text-ink-soft italic text-2xl lg:text-3xl mt-1">
                        Poo
                      </span>
                    </h3>
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink/35 text-right leading-relaxed">
                    02
                  </div>
                </div>
                <p className="text-ink-soft leading-[1.7] text-[15px]">
                  Paloma runs the calendar, the books, and the conversations
                  that don&apos;t happen on a ladder. She is who you reach when
                  you call the office for an estimate, a scheduling change, or
                  a question about a final coat. She is bilingual and answers
                  in whichever language you call in.
                </p>
                <ul className="mt-8 space-y-2 text-[13px] text-ink-soft">
                  {[
                    "Scheduling & estimates",
                    "Bilingual : English / Español",
                    "Customer follow-through",
                  ].map((s) => (
                    <li key={s} className="flex items-center gap-2">
                      <span className="block h-px w-3 bg-moss-deep" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Year span panel */}
        <div className="mt-10 grid grid-cols-12 items-center gap-6 border-t border-bone-light/12 pt-8">
          <div className="col-span-12 md:col-span-6 flex items-baseline gap-3">
            <span className="font-display text-3xl font-light tracking-tight text-bone-light/75">
              2012
            </span>
            <span className="h-px flex-1 bg-bone-light/20" />
            <span className="font-display text-3xl font-light tracking-tight text-copper">
              2026
            </span>
          </div>
          <p className="col-span-12 md:col-span-6 md:text-right font-mono text-[11px] uppercase tracking-[0.22em] text-bone-light/55">
            Same two owners. Same six cities. Same phone number.
          </p>
        </div>
      </div>
    </section>
  );
}
