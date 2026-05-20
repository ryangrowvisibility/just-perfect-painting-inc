export default function StoryColumn() {
  return (
    <section id="story" className="relative px-5 py-28 lg:py-40 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-12 gap-y-10 lg:gap-x-10 items-start">
          {/* Eyebrow column */}
          <div className="col-span-12 lg:col-span-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/12 bg-bone-light/80 px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-copper" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-moss-deep">
                01 · The story
              </span>
            </span>
            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/55">
              Tulare → Visalia → Porterville
            </p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/55">
              Repaints &amp; refinishing
            </p>
          </div>

          {/* Story column */}
          <div className="col-span-12 lg:col-span-9">
            <h2 className="font-display text-[clamp(1.85rem,4.2vw,3.4rem)] font-light leading-[1.1] tracking-tight text-ink">
              Fourteen years on the same Central Valley
              streets — and the same two names
              <span className="text-moss-deep italic"> on every estimate.</span>
            </h2>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6 text-[16px] leading-[1.7] text-ink-soft">
              <p className="md:col-span-2">
                <span className="float-left mr-3 mt-1 font-display text-[5.5rem] leading-[0.78] font-light text-moss-deep">
                  J
                </span>
                ust Perfect Painting was incorporated on April 26, 2012, after
                Fernando Poo-Munoz spent more than a decade learning the trade
                on Tulare County crews. From day one it has been a two-person
                front office — Fernando running the field as President, his
                partner Paloma Poo running the calendar and the books as Vice
                President. That arrangement has not changed once in fourteen
                years, and it&apos;s the reason a customer who calls the shop
                on a Monday morning ends up speaking to the same person who
                will stand in their kitchen that afternoon.
              </p>

              <p>
                The work that built the business was straightforward residential
                repaints — bedrooms, living rooms, trim packages, and the
                occasional whole-home interior. Word travelled the way it
                travels in the Valley: from neighbor to neighbor, from the
                Tulare side of Highway 99 over to Visalia, then south through
                Exeter, Farmersville, Lindsay and Porterville. Fourteen years
                later the truck still covers those same six cities, and the
                referral pattern still looks the same.
              </p>

              <p>
                Somewhere along the way the cabinet work became the
                signature. Kitchen and bathroom cabinet refinishing is the
                slowest, most exacting work a painter takes on — every door
                comes off, every hinge is bagged and labeled, every surface
                gets sanded, primed, and finished in coats that have to be
                identical front to back. Most contractors won&apos;t touch it.
                Fernando learned to do it well, then taught the crew to do it
                his way, and now it&apos;s the work the office gets called
                about most often.
              </p>

              <p className="md:col-span-2 border-l border-copper/60 pl-5 italic text-ink">
                We&apos;ve never had a website. The phone has rung for fourteen
                years on referrals alone. The two names on the corporation
                paperwork are the two people who will show up to your house.
                That has always been the deal — and it&apos;s the only deal we
                know how to make.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
