import { useMemo } from "react";
import { Hero } from "../components/sections/Hero";
import { TrustStrip } from "../components/sections/TrustStrip";
import { IntroSection } from "../components/sections/IntroSection";
import { ServicesGrid } from "../components/sections/ServicesGrid";
import { WhyChoose } from "../components/sections/WhyChoose";
import { ManufacturerStrip } from "../components/sections/ManufacturerStrip";
import { ProjectsShowcase } from "../components/sections/ProjectsShowcase";
import { Testimonials } from "../components/sections/Testimonials";
import { GuaranteeBand } from "../components/sections/GuaranteeBand";
import { ServiceArea } from "../components/sections/ServiceArea";
import { FinalCTA } from "../components/sections/FinalCTA";
import { FAQAccordion } from "../components/sections/FAQAccordion";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Reveal } from "../components/ui/Img";
import { ButtonLink } from "../components/ui/Button";
import { faqs } from "../data/faqs";
import { useSeo } from "../lib/seo";
import { faqSchema, roofingContractorSchema, websiteSchema } from "../lib/schema";

const homeFaqs = faqs.filter((f) =>
  [
    "Are quotations free?",
    "Do I need to pay a deposit?",
    "Is your roofing work guaranteed?",
    "Which areas do you cover?",
    "When is a full roof replacement necessary?",
    "How do I know if my roof needs repairing?",
  ].includes(f.q),
);

export default function HomePage() {
  const jsonLd = useMemo(
    () => [roofingContractorSchema, websiteSchema, faqSchema(homeFaqs)],
    [],
  );

  useSeo({
    title: "Roofing Bristol | R.S.M. Roofing Bristol — Roof Repairs & Replacements",
    description:
      "Professional roofers in Bristol. Roof repairs, roof replacement, flat roofing, fascias, leadwork and Velux installs across the BS postcode area. No deposit, pay on completion, work guaranteed.",
    path: "/",
    jsonLd,
  });

  return (
    <>
      <Hero />
      <TrustStrip />
      <IntroSection />
      <ServicesGrid />
      <WhyChoose />
      <ManufacturerStrip />
      <ProjectsShowcase />
      <Testimonials />

      <section className="bg-ivory py-16 md:py-24" aria-labelledby="home-faq-heading">
        <div className="container-wide grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Common questions"
              title="Straight answers, before you call"
              intro="A few of the questions we are asked most often. If yours isn't here, the full list covers repairs, replacement, quotes, guarantees, materials and storm damage."
            />
            <Reveal delay={180}>
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink to="/faqs" variant="ghost" withArrow>
                  All FAQs
                </ButtonLink>
                <ButtonLink to="/quote" variant="primary">
                  Get a free quote
                </ButtonLink>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <h2 id="home-faq-heading" className="sr-only">
              Frequently asked questions
            </h2>
            <FAQAccordion items={homeFaqs} />
          </div>
        </div>
      </section>

      <GuaranteeBand />
      <ServiceArea />
      <FinalCTA />
    </>
  );
}
