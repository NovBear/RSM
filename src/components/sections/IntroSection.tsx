import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { Img, Reveal } from "../ui/Img";

const points = [
  "Roof repairs, replacements and flat roofing undertaken",
  "Five-star reviews from customers on Google and Checkatrade",
  "Highly competitive prices with no deposit required",
  "Covering central Bristol and its suburbs across the BS postcodes",
];

export function IntroSection() {
  return (
    <section className="relative bg-ivory py-16 md:py-24 lg:py-28" aria-labelledby="intro-heading">
      <div className="container-wide grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* editorial image stack */}
        <div className="relative lg:col-span-6">
          <Reveal variant="mask" className="relative">
            <div className="relative overflow-hidden">
              <Img
                base="/images/project-reroof-progress"
                widths={[900, 1500]}
                alt="R.S.M. Roofing operative fixing battens on a fully scaffolded re-roof in Bristol"
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="aspect-[4/5] w-full sm:aspect-[5/4] lg:aspect-[4/5]"
                imgClassName="transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/45 via-transparent to-transparent" aria-hidden="true" />
            </div>
          </Reveal>

          <Reveal delay={160} className="static mt-4 sm:absolute sm:-bottom-6 sm:left-8 sm:right-auto sm:mt-0 sm:max-w-[300px] lg:-bottom-8">
            <div className="border-l-2 border-burnt bg-white p-5 shadow-[0_24px_60px_-30px_rgba(20,35,49,0.45)]">
              <p className="font-display text-[2rem] font-extrabold leading-none text-navy">15 yrs</p>
              <p className="mt-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-burnt">
                Guarantees advertised up to
              </p>
              <p className="mt-2 text-[0.75rem] leading-relaxed text-navy/55">
                Terms depend on the work carried out and are confirmed with your written quotation.
              </p>
            </div>
          </Reveal>
        </div>

        {/* copy */}
        <div className="lg:col-span-6 lg:pl-4">
          <Reveal>
            <p className="eyebrow text-burnt">Local roofing specialists</p>
          </Reveal>
          <Reveal delay={80}>
            <h2
              id="intro-heading"
              className="mt-4 text-[clamp(1.75rem,4vw,2.9rem)] leading-[1.06] text-navy"
            >
              Your Local Roofing
              <br className="hidden sm:block" /> Specialists in Bristol
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <div className="mt-6 space-y-4 text-[0.95rem] leading-[1.8] text-navy/70 md:text-[1rem]">
              <p>
                R.S.M. Roofing delivers top-class roofing services across central Bristol and its
                suburbs — from installing a new roof to replacing broken tiles and slates across the
                BS postcode area.
              </p>
              <p>
                As a well-established company with a team of highly experienced roofers, we
                consistently earn five-star reviews from customers who praise the standard of both
                our workmanship and our customer service. We give honest advice, agree a clear price
                and keep you informed from first visit to final clean-up.
              </p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-[0.85rem] leading-snug text-navy/75">
                  <span className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-burnt/12 text-burnt">
                    <Check className="size-2.5" strokeWidth={3.5} aria-hidden="true" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link
                to="/about"
                className="group inline-flex min-h-[44px] items-center gap-2 text-[0.85rem] font-semibold text-navy transition-colors hover:text-burnt"
              >
                <span className="link-underline">More about R.S.M. Roofing</span>
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <Link
                to="/our-work"
                className="group inline-flex min-h-[44px] items-center gap-2 text-[0.85rem] font-semibold text-navy/55 transition-colors hover:text-navy"
              >
                <span className="link-underline">See our recent work</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
