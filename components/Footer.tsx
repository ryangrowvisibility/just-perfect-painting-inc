export default function Footer() {
  return (
    <footer className="relative bg-moss-darkest text-bone-light/65 px-5 lg:px-10 pt-20 pb-10 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-12 gap-y-10 lg:gap-x-10 pb-12 border-b border-bone-light/10">
          <div className="col-span-12 lg:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3">
              <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-bone-light/10 text-bone-light">
                <span className="font-display text-base font-medium leading-none">J</span>
                <span className="absolute -bottom-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-copper" />
              </span>
              <span className="font-display text-bone-light text-xl tracking-tight">
                Just Perfect Painting Inc.
              </span>
            </a>
            <p className="mt-6 max-w-sm text-[14px] leading-[1.65]">
              Fourteen years of Tulare County interiors, exteriors, and cabinet
              refinishing — run by Fernando and Paloma Poo, with the same phone
              number since 2012.
            </p>
          </div>

          <nav className="col-span-6 lg:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-copper mb-4">
              Site
            </p>
            <ul className="space-y-2 text-[14px]">
              {[
                ["#story", "Story"],
                ["#owners", "Family"],
                ["#services", "Services"],
                ["#cabinets", "Cabinets"],
                ["#process", "Process"],
                ["#faq", "FAQ"],
              ].map(([h, l]) => (
                <li key={h}>
                  <a href={h} className="hover:text-bone-light transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-6 lg:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-copper mb-4">
              Cities
            </p>
            <ul className="space-y-2 text-[14px]">
              <li>Tulare</li>
              <li>Visalia</li>
              <li>Exeter</li>
              <li>Farmersville</li>
              <li>Lindsay</li>
              <li>Porterville</li>
            </ul>
          </div>

          <div className="col-span-12 lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-copper mb-4">
              Office
            </p>
            <p className="text-[14px] leading-[1.7]">
              2409 N Oaks St
              <br />
              Tulare, CA 93274
            </p>
            <a
              href="tel:+15597868346"
              className="mt-4 inline-block font-display text-2xl font-light text-bone-light hover:text-copper transition-colors"
            >
              (559) 786-8346
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between text-[12px]">
          <p>
            © 2026 Just Perfect Painting Inc. · CA Corporation #C3471330
          </p>
          <p className="font-mono uppercase tracking-[0.22em] text-bone-light/40">
            Bilingual office · English / Español
          </p>
        </div>
      </div>
    </footer>
  );
}
