import { useMemo, useState } from "react";
import { PageHero } from "../components/sections/PageHero";
import { FAQAccordion } from "../components/sections/FAQAccordion";
import { FinalCTA } from "../components/sections/FinalCTA";
import { Reveal } from "../components/ui/Img";
import { ButtonLink } from "../components/ui/Button";
import { faqCategories, faqs } from "../data/faqs";
import { site } from "../data/site";
import { useSeo } from "../lib/seo";
import { faqSchema } from "../lib/schema";

export default function FAQsPage() {
  const [active, setActive] = useState<string>("All");

  const jsonLd = useMemo(() => [faqSchema(faqs)], []);
  useSeo({
    title: "Roofing FAQs Bristol | R.S.M. Roofing Bristol",
    description:
      "Answers to common questions about roof repairs, roof replacement, free quotations, deposits and payment, guarantees, service areas, roofing materials and storm damage in Bristol.",
    path: "/faqs",
    jsonLd,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "FAQs", path: "/faqs" },
    ],
  });

  const categories = ["All", ...faqCategories] as const;
  const shown = active === "All" ? faqs : faqs.filter((f) => f.category === active);

  return (
    <>
      <PageHero
        eyebrow="FAQs"
        title="Roofing questions, answered"
        intro="Repairs, replacement, quotations, payment, guarantees, materials and storm damage — the questions we are asked most often, answered with what we can confirm."
        image="/images/service-chimney-1100.webp"
        imageBase="/images/service-chimney"
        widths={[700, 1100]}
        imageAlt="Chimney stack above a tiled roof against a cloudy sky"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "FAQs", path: "/faqs" },
        ]}
      >
        <ButtonLink to="/quote" variant="primary" withArrow>
          Request a Free Quote
        </ButtonLink>
      </PageHero>

      <section className="bg-ivory py-14 md:py-20">
        <div className="container-wide grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="eyebrow text-burnt">Jump to a topic</p>
                <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter FAQs by topic">
                  {categories.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setActive(c)}
                      aria-pressed={active === c}
                      className={`rounded-sm border px-3 py-2 text-[0.75rem] font-semibold transition-all ${
                        active === c
                          ? "border-navy bg-navy text-white"
                          : "border-navy/15 text-navy/65 hover:border-navy/40 hover:text-navy"
                      }`}
                    >
                      {c}
                      <span className="ml-1.5 text-[0.65rem] opacity-50">
                        {c === "All" ? faqs.length : faqs.filter((f) => f.category === c).length}
                      </span>
                    </button>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={100}>
                <div className="mt-7 border border-navy/10 bg-white p-5">
                  <p className="font-display text-[0.95rem] font-bold text-navy">Still not sure?</p>
                  <p className="mt-1.5 text-[0.82rem] leading-relaxed text-navy/60">
                    Call {site.ownerFirstName === "Rob" ? "Rob" : "us"} and the team on{" "}
                    <a href={site.phoneHref} className="font-semibold text-burnt underline underline-offset-2">
                      {site.phoneDisplay}
                    </a>{" "}
                    — we would rather answer a question than have you guess.
                  </p>
                  <div className="mt-4 space-y-2">
                    <ButtonLink to="/contact" variant="secondary" className="w-full">
                      Contact us
                    </ButtonLink>
                    <ButtonLink to="/quote" variant="ghost" className="w-full">
                      Get a free quote
                    </ButtonLink>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={160}>
                <div className="mt-5 border-l-2 border-burnt bg-white/60 p-4">
                  <p className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-burnt">A note on guarantees</p>
                  <p className="mt-2 text-[0.78rem] leading-relaxed text-navy/60">
                    Guarantees are advertised up to 15 years. The term that applies to your job depends on the
                    work and materials and is confirmed in writing — please ask if you want it set out before
                    commissioning any work.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-8">
            <h2 className="sr-only">{active === "All" ? "All frequently asked questions" : `${active} questions`}</h2>
            <FAQAccordion key={active} items={shown} defaultOpen={0} />
          </div>
        </div>
      </section>

      <FinalCTA
        headline="Have a question we haven't answered?"
        body="Call, WhatsApp or send us a message and we will get back to you with a straight answer."
      />
    </>
  );
}
