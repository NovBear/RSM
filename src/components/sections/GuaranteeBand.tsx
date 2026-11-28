import { BadgeCheck, CalendarCheck2, HandCoins, ShieldCheck } from "lucide-react";
import { ButtonLink } from "../ui/Button";
import { Reveal } from "../ui/Img";
import { site } from "../../data/site";

const highlights = [
  { icon: HandCoins, label: "No deposit required", sub: "Nothing to pay before we start" },
  { icon: CalendarCheck2, label: "Pay on completion", sub: "Settle the balance when the job is done" },
  { icon: BadgeCheck, label: "Free quotations", sub: "No-obligation estimates, in writing" },
];

export function GuaranteeBand() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-800 py-16 text-white md:py-20" aria-labelledby="guarantee-heading">
      <div className="absolute inset-0 bg-blueprint opacity-60" aria-hidden="true" />
      <div
        className="absolute -right-24 -top-24 size-[420px] rounded-full bg-burnt/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-wide relative grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow text-burnt-light">Guarantees &amp; reassurance</p>
          </Reveal>
          <Reveal delay={70}>
            <h2
              id="guarantee-heading"
              className="mt-4 text-[clamp(1.9rem,4.6vw,3.2rem)] leading-[1.03] text-white"
            >
              Quality Work. Guaranteed.
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 max-w-xl text-[0.95rem] leading-[1.8] text-white/65">
              All R.S.M. Roofing work is guaranteed, with guarantees advertised for{" "}
              <span className="font-semibold text-white">up to 15 years</span>. The period that applies to
              your job depends on the type and extent of work carried out and the materials specified — we
              confirm it in writing with your quotation so there is no ambiguity. Payment is due on
              completion, and we never ask for a deposit.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {highlights.map(({ icon: Icon, label, sub }) => (
                <li key={label} className="border border-white/12 bg-white/[0.03] p-4">
                  <Icon className="size-5 text-burnt-light" strokeWidth={1.7} aria-hidden="true" />
                  <p className="mt-3 font-display text-[0.85rem] font-bold leading-tight text-white">{label}</p>
                  <p className="mt-1 text-[0.72rem] leading-relaxed text-white/45">{sub}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ButtonLink to="/contact" variant="primary" withArrow>
                Discuss Your Roofing Project
              </ButtonLink>
              <a
                href={site.phoneHref}
                className="text-[0.85rem] font-semibold text-white/70 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
              >
                or call {site.phoneDisplay}
              </a>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <Reveal delay={140}>
            <div className="relative border border-white/15 bg-navy/40 p-7 backdrop-blur-sm">
              <ShieldCheck className="size-8 text-burnt-light" strokeWidth={1.5} aria-hidden="true" />
              <p className="mt-5 font-display text-[2.6rem] font-extrabold leading-none text-white">
                Up to 15<span className="ml-1 text-[1.1rem] font-bold text-burnt-light">years</span>
              </p>
              <p className="mt-2 text-[0.8rem] leading-relaxed text-white/55">
                Guarantee periods are advertised up to 15 years. The applicable term for your roof is
                confirmed in writing before work begins.
              </p>
              <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-[0.78rem] text-white/60">
                <p className="flex items-start gap-2.5">
                  <span className="mt-1.5 inline-block size-1 shrink-0 rounded-full bg-burnt" aria-hidden="true" />
                  Insurance details available on request
                </p>
                <p className="flex items-start gap-2.5">
                  <span className="mt-1.5 inline-block size-1 shrink-0 rounded-full bg-burnt" aria-hidden="true" />
                  Reviewed by customers on Google &amp; Checkatrade
                </p>
                <p className="flex items-start gap-2.5">
                  <span className="mt-1.5 inline-block size-1 shrink-0 rounded-full bg-burnt" aria-hidden="true" />
                  Experienced roofing team, based in Stoke Gifford
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
