export default function HeroQuote() {
  return (
    <section className="relative px-5 lg:px-10 py-24 lg:py-32 bg-moss-darkest text-bone-light overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(rgba(198, 152, 83, 0.6) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />
      <div className="mx-auto max-w-5xl relative">
        <span className="inline-flex items-center gap-2 rounded-full border border-bone-light/15 bg-bone-light/5 px-3 py-1 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-copper" />
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone-light/75">
            06 · From the homeowners
          </span>
        </span>

        <figure className="mt-10">
          <svg
            viewBox="0 0 40 32"
            className="h-8 w-10 text-copper mb-7"
            fill="currentColor"
            aria-hidden
          >
            <path d="M12 0C5 0 0 6 0 14c0 9 6 17 14 18l1-3c-5-1-9-5-9-10h6V0Zm26 0c-7 0-12 6-12 14 0 9 6 17 14 18l1-3c-5-1-9-5-9-10h6V0Z" />
          </svg>
          <blockquote className="font-display text-[clamp(1.65rem,3.2vw,2.8rem)] font-light leading-[1.18] tracking-tight text-bone-light">
            Fernando treated our kitchen like it was his own mother&apos;s.
            <span className="text-copper italic"> Every door taken off,</span>{" "}
            every hinge labeled, every coat sanded between. Two years on, the
            doors still look like the day they came back from the spray bay.
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-4">
            <span className="block h-px w-12 bg-copper" />
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-bone-light/65">
              Vetted homeowner
              <span className="block text-bone-light/40 normal-case font-body italic mt-1">
                Connectpainters · Tulare County
              </span>
            </div>
          </figcaption>
        </figure>

        {/* Small supporting quotes */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              text: "Paloma called the same afternoon, walked us through the estimate line by line, and never once tried to upsell us.",
              src: "Repeat customer · Visalia",
            },
            {
              text: "They moved the whole job around our daughter's wedding week. Painted the dining room at 6 am to make it work.",
              src: "Whole-home repaint · Exeter",
            },
            {
              text: "Three quotes — Fernando's was not the cheapest. He was the only one who actually inspected the trim before quoting.",
              src: "Cabinet refinish · Porterville",
            },
          ].map((q, i) => (
            <div key={i} className="bezel-outer !bg-bone-light/5 !border-bone-light/12">
              <div className="bezel-inner-dark !bg-moss-deep p-6 h-full">
                <p className="text-[14px] leading-[1.65] text-bone-light/85 italic">
                  &ldquo;{q.text}&rdquo;
                </p>
                <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-copper">
                  {q.src}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
