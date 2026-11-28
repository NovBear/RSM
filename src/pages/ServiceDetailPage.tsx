import { useMemo } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Check, Phone } from "lucide-react";
import { PageHero } from "../components/sections/PageHero";
import { FAQAccordion } from "../components/sections/FAQAccordion";
import { FinalCTA } from "../components/sections/FinalCTA";
import { Testimonials } from "../components/sections/Testimonials";
import { QuoteForm } from "../components/forms/QuoteForm";
import { Reveal, Img } from "../components/ui/Img";
import { ButtonLink } from "../components/ui/Button";
import { getService, servicePages, services } from "../data/services";
import { site } from "../data/site";
import { useSeo } from "../lib/seo";
import { faqSchema, serviceSchema } from "../lib/schema";

export default function ServiceDetailPage() {
  const { slug = "" } = useParams();
  const service = getService(slug);
  const exists = Boolean(service?.hasPage);

  const jsonLd = useMemo(() => {
    if (!service) return undefined;
    const blocks: Record<string, unknown>[] = [
      serviceSchema({
        name: `${service.title} Bristol`,
        description: service.summary,
        path: `/services/${service.slug}`,
        image: service.image,
      }),
    ];
    if (service.faqs?.length) blocks.push(faqSchema(service.faqs));
    return blocks;
  }, [service]);

  useSeo({
    title: service
      ? `${service.title} Bristol | R.S.M. Roofing Bristol`
      : "Roofing services | R.S.M. Roofing Bristol",
    description: service?.summary ?? "",
    path: `/services/${slug}`,
    noindex: !exists,
    image: service?.image.replace(/-\d+\.(?:webp|jpg)$/, "-1100.jpg"),
    jsonLd,
    breadcrumbs: service
      ? [
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ]
      : undefined,
  });

  if (!service || !service.hasPage) return <Navigate to="/services" replace />;

  const related = servicePages.filter((s) => s.slug !== service.slug).slice(0, 3);
  const others = services.filter((s) => s.slug !== service.slug && !s.hasPage).slice(0, 6);

  return (
    <>
      <PageHero
        eyebrow="Roofing service"
        title={`${service.title} in Bristol`}
        intro={service.summary}
        image={service.image}
        imageBase={service.image.replace(/-\d+\.(?:webp|jpg)$/, "")}
        widths={[700, 1100]}
        imageAlt={service.imageAlt}
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink to="/quote" variant="primary" withArrow>
            Request a Free Quote
          </ButtonLink>
          <ButtonLink
            href={site.phoneHref}
            variant="outlineLight"
            arrowIcon={<Phone className="size-4" strokeWidth={2.2} aria-hidden="true" />}
          >
            {site.phoneDisplay}
          </ButtonLink>
        </div>
      </PageHero>

      <section className="bg-ivory py-14 md:py-20 lg:py-24">
        <div className="container-wide grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7 xl:col-span-8">
            <Reveal>
              <p className="eyebrow text-burnt">{service.tagline}</p>
              <h2 className="mt-4 text-[clamp(1.5rem,3.6vw,2.4rem)] leading-tight text-navy">
                What's included
              </h2>
            </Reveal>

            <Reveal delay={80}>
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {service.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 border border-navy/10 bg-white px-4 py-3 text-[0.83rem] leading-snug text-navy/75">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-burnt" strokeWidth={3} aria-hidden="true" />
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>

            {service.body?.map((block, i) => (
              <Reveal key={block.heading} delay={100 + i * 60}>
                <div className="mt-10">
                  <h3 className="font-display text-[1.15rem] font-bold text-navy md:text-[1.3rem]">{block.heading}</h3>
                  <div className="mt-4 space-y-4 text-[0.9rem] leading-[1.8] text-navy/70">
                    {block.paragraphs.map((p) => (
                      <p key={p.slice(0, 40)}>{p}</p>
                    ))}
                  </div>
                  {block.list && (
                    <ul className="mt-5 space-y-2.5 border-l-2 border-burnt/30 pl-5">
                      {block.list.map((item) => (
                        <li key={item} className="text-[0.875rem] leading-relaxed text-navy/70">
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}

            {service.faqs && (
              <div className="mt-12">
                <Reveal>
                  <h2 className="text-[clamp(1.35rem,3vw,1.9rem)] leading-tight text-navy">
                    {service.title} — questions we're asked
                  </h2>
                </Reveal>
                <div className="mt-6">
                  <FAQAccordion items={service.faqs} defaultOpen={0} />
                </div>
              </div>
            )}

            <Reveal delay={80}>
              <div className="mt-10 flex flex-wrap gap-3">
                <ButtonLink to="/quote" variant="primary" withArrow>
                  Request a Free Quote
                </ButtonLink>
                <ButtonLink to="/services" variant="ghost">
                  All services
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          {/* sticky sidebar */}
          <aside className="lg:col-span-5 xl:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <div className="border border-navy/10 bg-white p-6">
                  <p className="font-display text-[1rem] font-bold text-navy">Need this doing?</p>
                  <p className="mt-1.5 text-[0.82rem] leading-relaxed text-navy/60">
                    Free, no-obligation quotation. No deposit, and nothing to pay until the work is complete.
                  </p>
                  <div className="mt-5 space-y-2.5">
                    <a
                      href={site.phoneHref}
                      className="flex items-center justify-center gap-2 rounded-sm bg-navy px-4 py-3 text-[0.82rem] font-semibold text-white transition-colors hover:bg-slate-blue"
                    >
                      <Phone className="size-4" aria-hidden="true" /> {site.phoneDisplay}
                    </a>
                    <ButtonLink to="/quote" variant="primary" className="w-full" withArrow>
                      Request a quote
                    </ButtonLink>
                  </div>
                  <div className="mt-5 space-y-2 border-t border-navy/10 pt-4 text-[0.75rem] text-navy/55">
                    <p className="flex items-center justify-between gap-2">
                      <span>Free quotations</span> <span className="font-semibold text-navy">Yes</span>
                    </p>
                    <p className="flex items-center justify-between gap-2">
                      <span>Deposit required</span> <span className="font-semibold text-navy">None</span>
                    </p>
                    <p className="flex items-center justify-between gap-2">
                      <span>Payment</span> <span className="font-semibold text-navy">On completion</span>
                    </p>
                    <p className="flex items-center justify-between gap-2">
                      <span>Guarantee</span> <span className="font-semibold text-navy">Up to 15 years</span>
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={100}>
                <div className="mt-5 overflow-hidden border border-navy/10">
                  <Img
                    base={service.image.replace(/-\d+\.(?:webp|jpg)$/, "")}
                    widths={[700, 1100]}
                    alt={service.imageAlt}
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    className="aspect-[4/3] w-full"
                  />
                </div>
              </Reveal>

              <Reveal delay={160}>
                <div className="mt-5 border border-navy/10 bg-white p-5">
                  <p className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-burnt">Also available</p>
                  <ul className="mt-3 space-y-2">
                    {others.map((o) => (
                      <li key={o.slug}>
                        <Link
                          to="/services"
                          className="group flex items-center justify-between gap-2 text-[0.82rem] text-navy/65 transition-colors hover:text-burnt"
                        >
                          {o.title}
                          <ArrowUpRight className="size-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/services"
                    className="mt-4 inline-flex items-center gap-1.5 text-[0.72rem] font-bold uppercase tracking-[0.12em] text-navy hover:text-burnt"
                  >
                    <ArrowLeft className="size-3" aria-hidden="true" /> All services
                  </Link>
                </div>
              </Reveal>
            </div>
          </aside>
        </div>
      </section>

      {/* related detail pages */}
      <section className="border-t border-navy/10 bg-white py-14">
        <div className="container-wide">
          <h2 className="text-[clamp(1.25rem,2.6vw,1.6rem)] text-navy">Related roofing services</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {related.map((r, i) => (
              <Reveal as="li" key={r.slug} delay={i * 70}>
                <Link
                  to={`/services/${r.slug}`}
                  className="group flex items-center justify-between gap-4 border border-navy/10 p-4 transition-colors hover:border-navy/30 hover:bg-ivory/60"
                >
                  <div>
                    <p className="font-display text-[0.9rem] font-bold text-navy group-hover:text-burnt">{r.title}</p>
                    <p className="mt-1 text-[0.75rem] text-navy/50">{r.tagline}</p>
                  </div>
                  <ArrowUpRight className="size-4 shrink-0 text-navy/30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-burnt" aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ivory-dark/50 py-14 md:py-20">
        <div className="container-wide grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-burnt">Free quotation</p>
              <h2 className="mt-4 text-[clamp(1.5rem,3.4vw,2.25rem)] leading-tight text-navy">
                Arrange your {service.title.toLowerCase()} quote
              </h2>
              <p className="mt-4 text-[0.9rem] leading-[1.8] text-navy/65">
                Tell us a little about the property and the roof. If you can add a photo, we can often give an
                initial view before we even visit.
              </p>
              <p className="mt-4 text-[0.82rem] text-navy/55">
                Prefer to talk?{" "}
                <a href={site.phoneHref} className="font-semibold text-burnt underline underline-offset-2">
                  Call {site.phoneDisplay}
                </a>
                .
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <QuoteForm compact />
          </div>
        </div>
      </section>

      <Testimonials variant="page" />
      <FinalCTA />
    </>
  );
}
