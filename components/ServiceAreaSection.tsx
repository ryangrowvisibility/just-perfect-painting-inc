const cities = [
  { name: "Tulare", code: "93274", desc: "Home base · North Oaks Street shop" },
  { name: "Visalia", code: "93277 · 91 · 92", desc: "Most calls outside Tulare" },
  { name: "Exeter", code: "93221", desc: "Whole-home & cabinet work" },
  { name: "Farmersville", code: "93223", desc: "Long-running referral base" },
  { name: "Lindsay", code: "93247", desc: "Exteriors most common" },
  { name: "Porterville", code: "93257", desc: "Cabinet refinishing trips" },
];

export default function ServiceAreaSection() {
  return (
    <section id="area" className="relative px-5 lg:px-10 py-28 lg:py-40 bg-bone-deep/55">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-12 items-end gap-4 mb-12">
          <div className="col-span-12 lg:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/12 bg-bone-light/80 px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-copper" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-moss-deep">
                07 · Service area
              </span>
            </span>
            <h2 className="mt-6 font-display text-[clamp(2rem,5vw,4.4rem)] font-light leading-[1.05] tracking-tight text-ink">
              Six Central Valley cities.
              <span className="block italic text-moss-deep">
                Same truck. Same crew.
              </span>
            </h2>
          </div>
          <p className="col-span-12 lg:col-span-4 lg:pl-6 text-ink-soft text-[16px] leading-[1.65]">
            We don&apos;t bid jobs we can&apos;t supervise ourselves. If you&apos;re
            outside this list, we&apos;ll tell you honestly and refer a painter
            we know.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {cities.map((c, i) => (
            <article key={c.name} className="bezel-outer">
              <div className="bezel-inner px-7 py-7 h-full flex flex-col">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-3xl font-light tracking-tight text-ink">
                    {c.name}
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-copper-deep">
                    0{i + 1}
                  </span>
                </div>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/55">
                  CA {c.code}
                </p>
                <div className="mt-6 border-t border-ink/8 pt-4">
                  <p className="text-[14px] leading-[1.55] text-ink-soft">
                    {c.desc}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
