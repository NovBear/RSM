import { Check, Clock, Phone, ShieldCheck } from "lucide-react";
import { QuoteForm } from "../components/forms/QuoteForm";
import { Reveal } from "../components/ui/Img";
import { WhatsAppIcon } from "../components/ui/icons";
import { site } from "../data/site";
import { featuredReviews } from "../data/reviews";
import { useSeo } from "../lib/seo";

export default function QuotePage() {
  useSeo({
    title: "Request a Free Roofing Quote | R.S.M. Roofing Bristol",
    description:
      "Request a free, no-obligation roofing quote in Bristol. Tell us about the roof, add a photo if you have one, and we will arrange a survey. No deposit, payment on completion.",
    path: "/quote",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Request a Quote", path: "/quote" },
    ],
  });

  const assurances = [
    "Free, no-obligation quotation",
    "No deposit — payment on completion",
    "Guarantees advertised up to 15 years",
    "Experienced roofing team, based in Bristol",
  ];

  const quote = featuredReviews[3];

  return (
    <section className="relative isolate overflow-hidden bg-navy pb-16 pt-28 md:pb-24 md:pt-32">
      <div className="absolute inset-0 bg-blueprint opacity-50" aria-hidden="true" />
      <div className="absolute -right-32 -top-32 size-[520px] rounded-full bg-burnt/10 blur-3xl" aria-hidden="true" />

      <div className="container-wide relative grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <p className="eyebrow text-burnt-light">Free quotation</p>
          <h1 className="mt-4 text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.02] text-white">
            Request a free roofing quote
          </h1>
          <p className="mt-5 max-w-lg text-[0.95rem] leading-[1.8] text-white/65">
            Tell us a little about the roof and we will arrange a time to take a look. No deposit, no
            obligation and no pressure — just an honest assessment and a written price.
          </p>

          <ul className="mt-7 space-y-2.5">
            {assurances.map((a) => (
              <li key={a} className="flex items-center gap-2.5 text-[0.85rem] text-white/70">
                <span className="inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-burnt/20 text-burnt-light">
                  <Check className="size-2.5" strokeWidth={3.5} aria-hidden="true" />
                </span>
                {a}
              </li>
            ))}
          </ul>

          <div className="mt-9 border-t border-white/10 pt-6">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-white/40">Prefer to talk?</p>
            <div className="mt-3 space-y-2.5">
              <a
                href={site.phoneHref}
                className="group flex items-center gap-3 text-[0.9rem] font-semibold text-white transition-colors hover:text-burnt-light"
              >
                <span className="inline-flex size-9 items-center justify-center rounded-sm border border-white/15">
                  <Phone className="size-4" aria-hidden="true" />
                </span>
                {site.phoneDisplay}
              </a>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-[0.9rem] text-white/70 transition-colors hover:text-burnt-light"
              >
                <span className="inline-flex size-9 items-center justify-center rounded-sm border border-white/15">
                  <WhatsAppIcon className="size-4" />
                </span>
                Send photos on WhatsApp
              </a>
            </div>
            <p className="mt-4 flex items-center gap-2 text-[0.72rem] text-white/40">
              <Clock className="size-3.5" aria-hidden="true" /> Mon–Fri 8am–6pm · Sat 9am–1pm
            </p>
          </div>

          <div className="mt-8 border border-white/10 bg-white/[0.03] p-5">
            <ShieldCheck className="size-5 text-burnt-light" strokeWidth={1.8} aria-hidden="true" />
            <blockquote className="mt-3 text-[0.82rem] leading-[1.7] text-white/60">“{quote.text}”</blockquote>
            <p className="mt-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-white/35">
              {quote.name} · {quote.source} review
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Reveal>
            <QuoteForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
