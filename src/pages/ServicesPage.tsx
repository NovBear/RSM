import { useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "../components/sections/PageHero";
import { ServicesGrid } from "../components/sections/ServicesGrid";
import { ManufacturerStrip } from "../components/sections/ManufacturerStrip";
import { FinalCTA } from "../components/sections/FinalCTA";
import { Reveal } from "../components/ui/Img";
import { servicePages, services } from "../data/services";
import { useSeo } from "../lib/seo";
import { serviceSchema } from "../lib/schema";
import { ButtonLink } from "../components/ui/Button";

export default function ServicesPage() {
  const jsonLd = useMemo(
    () =>
      servicePages.map((s) =>
        serviceSchema({
          name: s.title,
          description: s.summary,
          path: `/services/${s.slug}`,
          image: s.image.replace(/-\d+\.(?:webp|jpg)$/, "-1100.webp"),
        }),
      ),
    [],
  );

  useSeo({
    title: "Roofing Services in Bristol | R.S.M. Roofing Bristol",
    description:
      "Complete roofing services in Bristol: roof replacement, repairs, re-felting, flat roofing in GRP, EPDM and felt, fascias and gutters, leadwork, chimneys, tiling, Velux windows, storm damage and rendering.",
    path: "/services",
    jsonLd,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
  });

  return (
    <>
      <PageHero
        eyebrow="Roofing services"
        title="Roofing services across Bristol"
        intro="Qualified and competent in every aspect of pitched and flat roofing — plus guttering, roofline, leadwork and specialist installations. One experienced team, from a single slipped tile to a full replacement."
        image="/images/project-rereoof-wide-1500.webp"
        imageBase="/images/project-rereoof-wide"
        widths={[900, 1500]}
        imageAlt="Completed clay tiled roof with a Velux window, installed by R.S.M. Roofing in Bristol"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/quote" variant="primary" withArrow>
            Request a Free Quote
          </ButtonLink>
          <ButtonLink to="/our-work" variant="outlineLight">
            See recent work
          </ButtonLink>
        </div>
      </PageHero>

      {/* in-page service index */}
      <section className="border-b border-navy/10 bg-white py-8" aria-label="Jump to a service">
        <div className="container-wide">
          <ul className="hide-scrollbar flex gap-2 overflow-x-auto pb-1">
            {services.map((s) => (
              <li key={s.slug} className="shrink-0">
                <Link
                  to={s.hasPage ? `/services/${s.slug}` : "#services-heading"}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-navy/12 px-4 py-2.5 text-[0.75rem] font-semibold text-navy/65 transition-colors hover:border-burnt hover:text-burnt"
                >
                  {s.title}
                  {s.hasPage && <ArrowUpRight className="size-3" aria-hidden="true" />}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ServicesGrid compact />

      {/* detail pages call-out */}
      <section className="bg-ivory py-14 md:py-20">
        <div className="container-wide">
          <Reveal>
            <p className="eyebrow text-burnt">In depth</p>
            <h2 className="mt-3 max-w-2xl text-[clamp(1.5rem,3.4vw,2.25rem)] leading-tight text-navy">
              Detailed guides to our main roofing services
            </h2>
          </Reveal>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {servicePages.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={i * 60}>
                <Link
                  to={`/services/${s.slug}`}
                  className="group flex h-full flex-col justify-between gap-4 border border-navy/10 bg-white p-5 transition-all duration-400 hover:-translate-y-0.5 hover:border-navy/25 hover:shadow-[0_20px_40px_-30px_rgba(20,35,49,0.4)]"
                >
                  <div>
                    <h3 className="font-display text-[1rem] font-bold text-navy group-hover:text-burnt">{s.title}</h3>
                    <p className="mt-2 text-[0.82rem] leading-relaxed text-navy/60">{s.summary}</p>
                  </div>
                  <ul className="space-y-1.5">
                    {s.bullets.slice(0, 2).map((b) => (
                      <li key={b} className="flex items-start gap-2 text-[0.75rem] text-navy/55">
                        <Check className="mt-0.5 size-3 shrink-0 text-burnt" strokeWidth={3} aria-hidden="true" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <span className="inline-flex items-center gap-1.5 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-burnt">
                    Read more
                    <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ManufacturerStrip />
      <FinalCTA
        headline="Tell us about your roof"
        body="Send a few details and a photo if you have one, and we will arrange a free survey and a written quotation — no deposit, no obligation."
      />
    </>
  );
}
