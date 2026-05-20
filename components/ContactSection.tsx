export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative px-5 lg:px-10 py-28 lg:py-40 bg-moss-deep text-bone-light overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--brass) 1px, transparent 1px), linear-gradient(to bottom, var(--brass) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <div className="mx-auto max-w-7xl relative">
        <div className="grid grid-cols-12 gap-y-12 lg:gap-x-12">
          <div className="col-span-12 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-bone-light/15 bg-bone-light/5 px-3 py-1 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-copper" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone-light/75">
                09 · Talk to us
              </span>
            </span>
            <h2 className="mt-6 font-display text-[clamp(2.2rem,5.5vw,5.2rem)] font-light leading-[1.02] tracking-tight">
              Call the office.
              <span className="block italic text-copper">
                Paloma will answer.
              </span>
            </h2>
            <p className="mt-8 max-w-md text-bone-light/80 text-[16px] leading-[1.7]">
              We schedule estimates one homeowner at a time so we can give the
              call our full attention. Leave a name and city if we miss you
              and we&apos;ll call back the same day.
            </p>

            <a
              href="tel:+15597868346"
              className="group mt-10 inline-flex items-end gap-3 font-display text-[clamp(2.5rem,7vw,5.2rem)] font-light leading-none tracking-tight"
            >
              <span>(559)</span>
              <span className="text-copper italic">786</span>
              <span>8346</span>
              <span className="ml-3 mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-copper transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1 group-hover:-translate-y-1">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-bone-light/55">
              Voice · text · whatsapp · español
            </p>
          </div>

          <div className="col-span-12 lg:col-span-6">
            <div className="bezel-outer !bg-bone-light/8 !border-bone-light/15">
              <div className="bezel-inner-dark !bg-moss-darkest p-8 lg:p-10">
                <dl className="space-y-8">
                  <div className="grid grid-cols-12 gap-4">
                    <dt className="col-span-4 font-mono text-[10px] uppercase tracking-[0.22em] text-copper pt-1">
                      Office
                    </dt>
                    <dd className="col-span-8">
                      <p className="font-display text-xl font-light text-bone-light">
                        2409 N Oaks St
                      </p>
                      <p className="text-bone-light/75 text-[14px]">
                        Tulare, CA 93274
                      </p>
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=Just%20Perfect%20Painting%20Inc.&query_place_id=ChIJRwITp4QrlYARoWfYmQkPGnk"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-copper hover:text-brass"
                      >
                        Open in Maps
                        <span aria-hidden>→</span>
                      </a>
                    </dd>
                  </div>

                  <div className="grid grid-cols-12 gap-4 border-t border-bone-light/10 pt-8">
                    <dt className="col-span-4 font-mono text-[10px] uppercase tracking-[0.22em] text-copper pt-1">
                      Hours
                    </dt>
                    <dd className="col-span-8 space-y-1.5 text-[14px] text-bone-light/85 font-mono tracking-wider">
                      <p>Mon — Fri · 7:00 am – 6:00 pm</p>
                      <p>Sat · By appointment</p>
                      <p>Sun · Closed</p>
                      <p className="text-bone-light/55 italic mt-2 text-[12px]">
                        Estimates scheduled outside business hours by request.
                      </p>
                    </dd>
                  </div>

                  <div className="grid grid-cols-12 gap-4 border-t border-bone-light/10 pt-8">
                    <dt className="col-span-4 font-mono text-[10px] uppercase tracking-[0.22em] text-copper pt-1">
                      Service area
                    </dt>
                    <dd className="col-span-8 text-[14px] text-bone-light/85 leading-relaxed">
                      Tulare · Visalia · Exeter · Farmersville · Lindsay ·
                      Porterville
                    </dd>
                  </div>

                  <div className="grid grid-cols-12 gap-4 border-t border-bone-light/10 pt-8">
                    <dt className="col-span-4 font-mono text-[10px] uppercase tracking-[0.22em] text-copper pt-1">
                      Credentials
                    </dt>
                    <dd className="col-span-8 text-[14px] text-bone-light/85 leading-relaxed space-y-1">
                      <p>CA Corporation #C3471330</p>
                      <p>Connectpainters Premium · Vetted · Certified</p>
                      <p>Incorporated 4 · 26 · 2012</p>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
