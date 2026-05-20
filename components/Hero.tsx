export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100dvh] pt-32 pb-20 px-5 lg:px-10"
    >
      {/* Mesh background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 -left-24 h-[460px] w-[460px] rounded-full bg-gradient-to-br from-moss-soft/30 via-moss/0 to-transparent blur-3xl" />
        <div className="absolute top-1/3 right-[-180px] h-[520px] w-[520px] rounded-full bg-gradient-to-br from-copper/15 via-brass/5 to-transparent blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-[300px] w-[300px] rounded-full bg-moss/12 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl">
        {/* Top eyebrow row */}
        <div className="rise flex flex-wrap items-center justify-between gap-4 pb-12 lg:pb-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-ink/12 bg-bone-light/70 px-3 py-1 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-copper copper-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-moss-deep">
              Vol. XIV · Tulare County
            </span>
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/45">
            Issue 02 / 2026
          </span>
        </div>

        {/* Editorial split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-10 items-start">
          {/* Headline column */}
          <div className="lg:col-span-7">
            <h1 className="rise rise-delay-1 font-display font-light leading-[0.92] tracking-tight text-ink">
              <span className="block text-[clamp(2.75rem,8.2vw,7.5rem)]">
                A painter
              </span>
              <span className="block text-[clamp(2.75rem,8.2vw,7.5rem)]">
                you can
              </span>
              <span className="relative block">
                <span className="text-[clamp(2.75rem,8.2vw,7.5rem)] italic font-normal text-moss-deep">
                  trust&nbsp;in&nbsp;the
                </span>
              </span>
              <span className="flex items-baseline gap-3 lg:gap-5 mt-1">
                <span className="text-[clamp(2.75rem,8.2vw,7.5rem)]">
                  family.
                </span>
                <span className="hidden sm:inline-block h-2 w-2 rounded-full bg-copper translate-y-[-0.5em]" />
              </span>
            </h1>

            <p className="rise rise-delay-2 mt-10 max-w-[44ch] text-[17px] leading-[1.65] text-ink-soft lg:text-[19px]">
              Since 2012, Fernando and Paloma Poo have personally answered every
              estimate, walked every job site, and laid the final coat on
              cabinet doors that outlast their warranties. No subcontractors
              you&apos;ve never met. No truck rolling away before the masking is
              off the trim.
            </p>

            <div className="rise rise-delay-3 mt-10 flex flex-wrap items-center gap-3">
              <a
                href="tel:+15597868346"
                className="group inline-flex items-center gap-3 rounded-full bg-moss-deep py-2.5 pl-6 pr-2 text-[15px] font-medium text-bone-light transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-moss-darkest active:scale-[0.98]"
              >
                <span>Call (559) 786-8346</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-copper transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-px">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 text-bone-light"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </a>
              <a
                href="#cabinets"
                className="group inline-flex items-center gap-3 rounded-full border border-ink/15 bg-bone-light/60 py-2.5 pl-6 pr-2 text-[15px] font-medium text-ink-soft backdrop-blur transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-bone-light"
              >
                Cabinet refinishing
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-moss-deep text-bone-light transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-px">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17 17 7M9 7h8v8" />
                  </svg>
                </span>
              </a>
            </div>

            <p className="rise rise-delay-4 mt-7 max-w-[44ch] font-mono text-[11px] uppercase tracking-[0.18em] text-ink/55">
              Free in-home estimate · Bilingual office · Insured · CA Corp
              #C3471330
            </p>
          </div>

          {/* Bento right column */}
          <div className="lg:col-span-5 lg:pl-6">
            <div className="rise rise-delay-3 grid grid-cols-6 gap-3 lg:gap-4">
              {/* Big card — rating */}
              <div className="bezel-outer col-span-6">
                <div className="bezel-inner-dark px-7 py-7">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="font-display text-6xl font-light tracking-tight">
                          5
                        </span>
                        <span className="font-display text-xl text-bone-light/60">
                          / 5
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-bone-light/60">
                        Connectpainters rating
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      <div className="flex gap-0.5 text-copper">
                        {[0, 1, 2, 3, 4].map((i) => (
                          <svg
                            key={i}
                            viewBox="0 0 24 24"
                            className="h-3.5 w-3.5"
                            fill="currentColor"
                          >
                            <path d="M12 2.4l2.95 5.98 6.6.96-4.78 4.66 1.13 6.58L12 17.5l-5.9 3.1 1.13-6.58L2.45 9.34l6.6-.96L12 2.4Z" />
                          </svg>
                        ))}
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone-light/55">
                        Premium · Vetted · Certified
                      </span>
                    </div>
                  </div>
                  <div className="mt-6 border-t border-bone-light/10 pt-5">
                    <p className="text-[13px] leading-relaxed text-bone-light/80 italic">
                      &ldquo;Fernando treated our kitchen like it was his own
                      mother&apos;s — every door taken off, every hinge
                      labeled, every coat sanded between.&rdquo;
                    </p>
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-bone-light/50">
                      Vetted homeowner · Connectpainters
                    </p>
                  </div>
                </div>
              </div>

              {/* Tenure card */}
              <div className="bezel-outer col-span-4">
                <div className="bezel-inner px-6 py-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-moss-deep">
                    In business
                  </span>
                  <div className="mt-3 flex items-end gap-1.5">
                    <span className="font-display text-[3.4rem] font-light leading-none text-ink">
                      14
                    </span>
                    <span className="pb-1 font-display text-2xl text-moss-mid">
                      yrs
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/55">
                    incorporated 4 · 26 · 2012
                  </p>
                </div>
              </div>

              {/* Counties card */}
              <div className="bezel-outer col-span-2">
                <div className="bezel-inner px-4 py-6 text-center">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-moss-deep">
                    Cities
                  </span>
                  <span className="mt-2 block font-display text-[3.4rem] font-light leading-none text-ink">
                    6
                  </span>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/55">
                    served
                  </p>
                </div>
              </div>

              {/* Specialty card */}
              <div className="bezel-outer col-span-6">
                <div className="bezel-inner flex items-center justify-between gap-4 px-6 py-5">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-copper-deep">
                      House specialty
                    </span>
                    <p className="mt-1 font-display text-xl font-medium leading-tight text-ink">
                      Kitchen & bathroom
                      <br />
                      cabinet refinishing
                    </p>
                  </div>
                  <svg
                    viewBox="0 0 64 64"
                    className="h-14 w-14 text-moss-deep"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="10" y="14" width="44" height="36" rx="2" />
                    <line x1="32" y1="14" x2="32" y2="50" />
                    <line x1="10" y1="32" x2="54" y2="32" />
                    <circle cx="28" cy="22" r="0.7" fill="currentColor" />
                    <circle cx="28" cy="42" r="0.7" fill="currentColor" />
                    <circle cx="36" cy="22" r="0.7" fill="currentColor" />
                    <circle cx="36" cy="42" r="0.7" fill="currentColor" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom marker row */}
        <div className="rise rise-delay-5 mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/55">
            Tulare · Visalia · Exeter · Farmersville · Lindsay · Porterville
          </span>
          <a
            href="#story"
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-moss-deep"
          >
            Read the story
            <span className="block h-px w-10 bg-moss-deep transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:w-16" />
          </a>
        </div>
      </div>
    </section>
  );
}
