import { Link } from "react-router-dom";
import { ArrowLeft, Phone } from "lucide-react";
import { site } from "../data/site";
import { services } from "../data/services";
import { useSeo } from "../lib/seo";

export default function NotFoundPage() {
  useSeo({
    title: "Page not found | R.S.M. Roofing Bristol",
    description: "The page you were looking for could not be found. Browse our roofing services or contact R.S.M. Roofing Bristol.",
    path: "/404",
    noindex: true,
  });

  return (
    <section className="relative isolate flex min-h-[80vh] items-center overflow-hidden bg-navy py-24">
      <div className="absolute inset-0 bg-blueprint opacity-50" aria-hidden="true" />
      <div className="container-wide relative">
        <p className="font-display text-[clamp(4rem,14vw,9rem)] font-extrabold leading-none text-white/[0.08]">404</p>
        <h1 className="-mt-4 text-[clamp(1.75rem,4.4vw,3rem)] leading-tight text-white">
          That page has been re-roofed
        </h1>
        <p className="mt-4 max-w-lg text-[0.95rem] leading-[1.8] text-white/60">
          We couldn't find the page you were looking for. Try one of the links below, or call us and we will
          point you in the right direction.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-sm bg-burnt px-6 py-3.5 text-[0.875rem] font-semibold text-white transition-colors hover:bg-burnt-dark"
          >
            <ArrowLeft className="size-4" aria-hidden="true" /> Back to home
          </Link>
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-2 rounded-sm border border-white/30 px-6 py-3.5 text-[0.875rem] font-semibold text-white transition-colors hover:bg-white hover:text-navy"
          >
            <Phone className="size-4" aria-hidden="true" /> {site.phoneDisplay}
          </a>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-white/35">Popular pages</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {[
              { label: "Services", to: "/services" },
              { label: "Our Work", to: "/our-work" },
              { label: "Reviews", to: "/reviews" },
              { label: "FAQs", to: "/faqs" },
              { label: "Contact", to: "/contact" },
              { label: "Request a Quote", to: "/quote" },
            ].map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="inline-flex rounded-full border border-white/15 px-3.5 py-1.5 text-[0.75rem] text-white/70 transition-colors hover:border-burnt hover:text-white"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            {services
              .filter((s) => s.hasPage)
              .slice(0, 3)
              .map((s) => (
                <li key={s.slug}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="inline-flex rounded-full border border-white/15 px-3.5 py-1.5 text-[0.75rem] text-white/70 transition-colors hover:border-burnt hover:text-white"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
