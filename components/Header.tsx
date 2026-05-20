"use client";

import { useState, useEffect } from "react";

const links = [
  { href: "#story", label: "Story" },
  { href: "#owners", label: "Family" },
  { href: "#services", label: "Services" },
  { href: "#cabinets", label: "Cabinets" },
  { href: "#process", label: "Process" },
  { href: "#area", label: "Service Area" },
  { href: "#faq", label: "FAQ" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [elevated, setElevated] = useState(false);

  useEffect(() => {
    const onScroll = () => setElevated(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 flex justify-center px-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          elevated ? "pt-3" : "pt-6"
        }`}
      >
        <nav
          className={`flex w-full max-w-6xl items-center justify-between gap-6 rounded-full border border-ink/10 px-3 py-2 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            elevated
              ? "bg-bone-light/85 shadow-[0_18px_40px_-30px_rgba(13,26,20,0.4)]"
              : "bg-bone-light/55"
          }`}
        >
          <a
            href="#top"
            className="group flex items-center gap-3 pl-3 pr-2"
            aria-label="Just Perfect Painting home"
          >
            <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-moss text-bone-light">
              <span className="font-display text-[15px] font-semibold leading-none">
                J
              </span>
              <span className="absolute -bottom-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-copper copper-pulse" />
            </span>
            <span className="font-display text-[15px] font-medium tracking-tight text-ink">
              Just Perfect{" "}
              <span className="text-moss-mid font-mono text-[11px] tracking-[0.18em] uppercase ml-1">
                est. 2012
              </span>
            </span>
          </a>

          <ul className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-full px-3 py-1.5 text-[13px] font-medium text-ink-soft transition-colors hover:bg-moss/8 hover:text-moss-deep"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="tel:+15597868346"
              className="group hidden sm:inline-flex items-center gap-2.5 rounded-full bg-moss-deep py-2 pl-4 pr-1.5 text-[13px] font-medium text-bone-light transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-moss-darkest active:scale-[0.98]"
            >
              <span>(559) 786-8346</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-copper text-bone-light transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-px">
                <PhoneIcon />
              </span>
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="relative flex h-10 w-10 lg:hidden items-center justify-center rounded-full bg-bone-deep/70 border border-ink/10 hover:bg-bone-deep transition-colors"
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 top-0 h-px w-4 bg-ink transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    open ? "translate-y-1.5 rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 bottom-0 h-px w-4 bg-ink transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    open ? "-translate-y-1.5 -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <div
        className={`fixed inset-0 z-30 lg:hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="absolute inset-0 bg-moss-darkest/70 backdrop-blur-2xl" />
        <div className="relative flex h-full flex-col justify-between px-6 pt-28 pb-12">
          <ul className="flex flex-col gap-1">
            {links.map((l, i) => (
              <li
                key={l.href}
                style={{ transitionDelay: open ? `${120 + i * 70}ms` : "0ms" }}
                className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  open
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
              >
                <a
                  onClick={() => setOpen(false)}
                  href={l.href}
                  className="block py-3 font-display text-4xl font-light text-bone-light hover:text-copper"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="tel:+15597868346"
            onClick={() => setOpen(false)}
            className="inline-flex w-fit items-center gap-3 rounded-full bg-copper py-3 pl-5 pr-3 text-base font-medium text-bone-light"
          >
            (559) 786-8346
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-moss-darkest text-bone-light">
              <PhoneIcon />
            </span>
          </a>
        </div>
      </div>
    </>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
