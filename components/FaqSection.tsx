"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Are you actually licensed?",
    a: "Just Perfect Painting Inc. is a California corporation (entity #C3471330) and carries commercial liability and workers' comp insurance for the crew. We can email a current certificate of insurance to your name or property manager before the first day on site. Connectpainters separately lists the company as Premium, Vetted, and Certified.",
  },
  {
    q: "How long has the family been doing this?",
    a: "The corporation was incorporated on April 26, 2012 and has been operating continuously since September of that year — fourteen full years on the same six Tulare County cities, with Fernando and Paloma Poo at the front of every estimate the entire time.",
  },
  {
    q: "Do you take cabinet jobs everywhere, or only Tulare?",
    a: "Cabinet refinishing is the work we travel the farthest for. Anywhere in Tulare, Visalia, Exeter, Farmersville, Lindsay or Porterville is normal range. Outside the six-city radius we'll talk it through case-by-case — sometimes we'll take it, sometimes we'll honestly tell you to find a closer painter.",
  },
  {
    q: "How long is a typical cabinet refinishing job?",
    a: "Plan for the kitchen to be out of full service for about five to seven working days from the morning doors come off to the morning they're rehung. Boxes and face frames are brushed in place; doors and drawer fronts go back to our spray bay so the family can still use the room for breakfast.",
  },
  {
    q: "Do you give free estimates?",
    a: "Yes. Estimates are free, written, and Fernando does them in person. We don't quote off photos or texts — the estimate is only as good as the eyes that wrote it.",
  },
  {
    q: "Can you work after-hours for our retail space?",
    a: "Yes. Commercial work — offices, storefronts, light retail — is regularly scheduled nights and weekends so the lights can stay on during business hours. We coordinate with property managers and building owners directly.",
  },
  {
    q: "Do you speak Spanish?",
    a: "Sí. Paloma corre la oficina en inglés y español, y Fernando es bilingüe en el campo. Cualquiera de los dos contestará en el idioma en el que usted llame.",
  },
];

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative px-5 lg:px-10 py-28 lg:py-40">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-12 items-end gap-4 mb-12">
          <div className="col-span-12 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/12 bg-bone-light/80 px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-copper" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-moss-deep">
                08 · Questions
              </span>
            </span>
            <h2 className="mt-6 font-display text-[clamp(2rem,5vw,4.4rem)] font-light leading-[1.05] tracking-tight text-ink">
              The same seven questions
              <span className="italic text-moss-deep"> we get every week.</span>
            </h2>
          </div>
        </div>

        <div className="bezel-outer">
          <div className="bezel-inner overflow-hidden">
            <ul>
              {faqs.map((f, i) => {
                const isOpen = open === i;
                return (
                  <li
                    key={f.q}
                    className={`border-b border-ink/8 last:border-b-0`}
                  >
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="group flex w-full items-start justify-between gap-6 px-7 py-6 lg:px-10 text-left transition-colors hover:bg-moss/5"
                    >
                      <div className="flex items-start gap-5">
                        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-copper-deep pt-1.5">
                          0{i + 1}
                        </span>
                        <h3 className="font-display text-[19px] lg:text-[22px] font-medium leading-snug text-ink">
                          {f.q}
                        </h3>
                      </div>
                      <span
                        className={`relative mt-2 block h-5 w-5 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen ? "rotate-45" : ""
                        }`}
                      >
                        <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-moss-deep" />
                        <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-moss-deep" />
                      </span>
                    </button>
                    <div
                      className={`grid transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-7 pb-7 lg:px-10 lg:pl-[5.5rem] lg:pb-8 text-[15px] leading-[1.7] text-ink-soft max-w-3xl">
                          {f.a}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
