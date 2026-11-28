import { Check, Phone, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHero } from "../components/sections/PageHero";
import { ManufacturerStrip } from "../components/sections/ManufacturerStrip";
import { GuaranteeBand } from "../components/sections/GuaranteeBand";
import { FinalCTA } from "../components/sections/FinalCTA";
import { Testimonials } from "../components/sections/Testimonials";
import { Img, Reveal } from "../components/ui/Img";
import { SectionHeading } from "../components/ui/SectionHeading";
import { ButtonLink } from "../components/ui/Button";
import { site } from "../data/site";
import { useSeo } from "../lib/seo";

const approach = [
  {
    title: "We look before we quote",
    body: "Every roof gets a proper survey — tiles, ridges, valleys, flashings, gutters and the loft space where needed. We quote for what the roof actually needs, not for the biggest job we could sell you.",
  },
  {
    title: "You get it in writing",
    body: "Clear, itemised quotations with the guarantee that applies to your work set out in writing, so there are no surprises when the invoice arrives.",
  },
  {
    title: "We keep you informed",
    body: "Progress updates and photographs as the job runs, particularly helpful if you are not at the property during the work.",
  },
  {
    title: "We leave it clean",
    body: "Waste removed, site swept and a walk-round with you at the end. Reviews regularly single out the standard of our clean-up.",
  },
];

const values = [
  "Experienced roofing team, not a call centre",
  "Free, no-obligation quotations",
  "No deposit required — pay on completion",
  "Guarantees advertised up to 15 years",
  "Honest advice on repair versus replacement",
  "Caring for you and your roof",
];

export default function AboutPage() {
  useSeo({
    title: "About Us | R.S.M. Roofing Bristol — Local Bristol Roofers",
    description:
      "R.S.M. Roofing is a well-established Bristol roofing company based in Stoke Gifford, BS34. An experienced team delivering roof repairs, replacements, flat roofing and specialist work across the BS postcode area.",
    path: "/about",
    image: "/images/project-reroof-progress-1500.jpg",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: "About R.S.M. Roofing Bristol",
      url: "https://rsmroofingbristol.com/about",
      about: { "@type": "RoofingContractor", name: "R.S.M. Roofing Bristol" },
    },
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
    ],
  });

  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A Bristol roofing team built on reputation"
        intro="R.S.M. Roofing is a well-established Bristol roofing company with a team of highly experienced roofers. We work across central Bristol, its suburbs and the wider BS postcode area."
        image="/images/about-workshop-1100.webp"
        imageBase="/images/about-workshop"
        widths={[700, 1100]}
        imageAlt="New Roofshield membrane and treated battens laid out on a Bristol roof"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/quote" variant="primary" withArrow>
            Request a Free Quote
          </ButtonLink>
          <ButtonLink href={site.phoneHref} variant="outlineLight">
            Call {site.phoneDisplay}
          </ButtonLink>
        </div>
      </PageHero>

      {/* story */}
      <section className="bg-ivory py-16 md:py-24">
        <div className="container-wide grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Who we are"
              title="Caring for you and your roof"
              intro="We deliver top-class roofing services, from installing a new roof to replacing broken tiles and slates, across central Bristol and its suburbs in the BS postcode area."
            />
            <div className="mt-6 space-y-4 text-[0.95rem] leading-[1.85] text-navy/70">
              <p>
                As a well-established company with a team of highly experienced roofers, we consistently earn
                five-star reviews from happy customers on Checkatrade and Google, who praise us for high
                standards of both workmanship and customer service.
              </p>
              <p>
                Our prices are highly competitive and all our roofing work is guaranteed. No deposit is required
                and customers pay on completion — which means the risk sits with us, not with you.
              </p>
              <p>
                We are qualified and competent to undertake any installation and repair work related to pitched
                or flat roofing, including guttering, roofline and leadwork. Alongside the everyday work we take
                on the specialist jobs many roofing companies cannot: traditional leadwork on heritage
                buildings, chimney and parapet rebuilding, Velux installations and GRP flat roofs.
              </p>
            </div>

            <Reveal delay={100}>
              <ul className="mt-8 grid gap-2.5 sm:grid-cols-2">
                {values.map((v) => (
                  <li key={v} className="flex items-start gap-2.5 text-[0.85rem] leading-snug text-navy/75">
                    <span className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-burnt/12 text-burnt">
                      <Check className="size-2.5" strokeWidth={3.5} aria-hidden="true" />
                    </span>
                    {v}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal variant="mask">
              <Img
                base="/images/team-roofer"
                widths={[800, 1400]}
                alt="A roofer fixing tiles on a pitched roof"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="aspect-[3/4] w-full"
              />
            </Reveal>
            <Reveal delay={120}>
              <div className="mt-5 border border-navy/10 bg-white p-5">
                <ShieldCheck className="size-5 text-burnt" strokeWidth={1.8} aria-hidden="true" />
                <p className="mt-3 font-display text-[0.95rem] font-bold text-navy">No deposit, pay on completion</p>
                <p className="mt-1.5 text-[0.8rem] leading-relaxed text-navy/60">
                  You do not pay anything up front. We invoice when the work is finished and you are happy with
                  it — and we will send our insurance details on request.
                </p>
                <a
                  href={site.phoneHref}
                  className="mt-4 inline-flex items-center gap-2 text-[0.8rem] font-semibold text-burnt"
                >
                  <Phone className="size-3.5" aria-hidden="true" /> {site.phoneDisplay}
                </a>
              </div>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-4 text-[0.72rem] leading-relaxed text-navy/40">
                Team photographs are being updated. The image above is licensed reference photography and will
                be replaced with genuine photographs of the R.S.M. Roofing team.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* approach */}
      <section className="bg-white py-16 md:py-24">
        <div className="container-wide">
          <SectionHeading
            eyebrow="How we work"
            title="Four things that don't change, job to job"
            intro="The detail of the work varies. The way we go about it doesn't."
          />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 80} className="border-t-2 border-navy/10 pt-5 transition-colors hover:border-burnt">
                <span className="font-display text-[0.7rem] font-bold tabular-nums text-burnt">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-[0.98rem] font-bold leading-snug text-navy">{a.title}</h3>
                <p className="mt-2 text-[0.82rem] leading-[1.75] text-navy/60">{a.body}</p>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={120}>
            <div className="mt-10 flex flex-wrap items-center gap-4 border border-navy/10 bg-ivory p-5">
              <p className="flex-1 text-[0.85rem] leading-relaxed text-navy/65">
                Want to see how this works in practice?{" "}
                <Link to="/our-work" className="font-semibold text-navy underline decoration-burnt decoration-2 underline-offset-4 hover:text-burnt">
                  Look through our recent roofing work
                </Link>{" "}
                or read what customers say on{" "}
                <Link to="/reviews" className="font-semibold text-navy underline decoration-burnt decoration-2 underline-offset-4 hover:text-burnt">
                  Google and Checkatrade
                </Link>
                .
              </p>
              <ButtonLink to="/contact" variant="secondary" withArrow>
                Get in touch
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <ManufacturerStrip />
      <Testimonials variant="page" />
      <GuaranteeBand />
      <FinalCTA />
    </>
  );
}
