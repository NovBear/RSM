import { Link } from "react-router-dom";
import { PageHero } from "../components/sections/PageHero";
import { services } from "../data/services";
import { useSeo } from "../lib/seo";

const pages = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Our Work", to: "/our-work" },
  { label: "About Us", to: "/about" },
  { label: "Reviews", to: "/reviews" },
  { label: "FAQs", to: "/faqs" },
  { label: "Contact", to: "/contact" },
  { label: "Request a Free Quote", to: "/quote" },
  { label: "Privacy & Cookie Policy", to: "/privacy" },
];

export default function SitemapPage() {
  useSeo({
    title: "Sitemap | R.S.M. Roofing Bristol",
    description: "Every page on the R.S.M. Roofing Bristol website, including all roofing service pages.",
    path: "/sitemap",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Sitemap", path: "/sitemap" },
    ],
  });

  return (
    <>
      <PageHero
        eyebrow="Sitemap"
        title="Every page, in one place"
        intro="A full index of the R.S.M. Roofing Bristol website."
        image="/images/service-tiling-1100.webp"
        imageBase="/images/service-tiling"
        widths={[700, 1100]}
        imageAlt="Close-up of neatly laid clay pantiles"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Sitemap", path: "/sitemap" },
        ]}
        aspect="min-h-[30vh] md:min-h-[34vh]"
      />

      <section className="bg-ivory py-14 md:py-20">
        <div className="container-wide grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-display text-[1.05rem] font-bold text-navy">Main pages</h2>
            <ul className="mt-4 divide-y divide-navy/10 border-y border-navy/10">
              {pages.map((p) => (
                <li key={p.to}>
                  <Link
                    to={p.to}
                    className="flex items-center justify-between py-3 text-[0.9rem] text-navy/70 transition-colors hover:text-burnt"
                  >
                    {p.label}
                    <span aria-hidden="true" className="text-navy/25">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-[1.05rem] font-bold text-navy">Service pages</h2>
            <ul className="mt-4 divide-y divide-navy/10 border-y border-navy/10">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    to={s.hasPage ? `/services/${s.slug}` : "/services"}
                    className="flex items-center justify-between gap-4 py-3 text-[0.9rem] text-navy/70 transition-colors hover:text-burnt"
                  >
                    {s.title}
                    <span aria-hidden="true" className="shrink-0 text-[0.7rem] text-navy/30">
                      {s.hasPage ? "detail page" : "on services"}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
