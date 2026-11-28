import { Link } from "react-router-dom";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "../ui/Logo";
import { WhatsAppIcon } from "../ui/icons";
import { site, reviewPlatforms } from "../../data/site";
import { services } from "../../data/services";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Our Work", to: "/our-work" },
  { label: "About Us", to: "/about" },
  { label: "Reviews", to: "/reviews" },
  { label: "FAQs", to: "/faqs" },
  { label: "Contact", to: "/contact" },
  { label: "Request a Quote", to: "/quote" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-navy text-white/70">
      <div className="absolute inset-0 bg-blueprint opacity-60" aria-hidden="true" />
      <div className="absolute -left-24 top-0 h-full w-1/2 bg-gradient-to-r from-navy via-navy/60 to-transparent" aria-hidden="true" />

      <div className="relative container-wide pb-10 pt-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* brand */}
          <div className="lg:col-span-4">
            <Logo dark height={40} />
            <p className="mt-6 max-w-sm text-[0.9rem] leading-relaxed text-white/60">
              An experienced team of Bristol roofers delivering roof repairs, replacements, flat
              roofing and specialist work across the BS postcode area. Guaranteed workmanship, no
              deposit and payment on completion.
            </p>

            <div className="mt-7 space-y-3 text-[0.9rem]">
              <a href={site.phoneHref} className="group flex items-center gap-3 text-white transition-colors hover:text-burnt-light">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-sm border border-white/15 transition-colors group-hover:border-burnt/60">
                  <Phone className="size-4" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="font-semibold tracking-tight">{site.phoneDisplay}</span>
              </a>
              <a href={site.emailHref} className="group flex items-center gap-3 transition-colors hover:text-burnt-light">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-sm border border-white/15 transition-colors group-hover:border-burnt/60">
                  <Mail className="size-4" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="break-all">{site.email}</span>
              </a>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 transition-colors hover:text-burnt-light"
              >
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-sm border border-white/15 transition-colors group-hover:border-burnt/60">
                  <WhatsAppIcon className="size-4" />
                </span>
                <span>WhatsApp — {site.phoneDisplay}</span>
              </a>
              <div className="flex items-start gap-3">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-sm border border-white/15">
                  <MapPin className="size-4" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <address className="not-italic leading-relaxed">
                  {site.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                  <a
                    href={site.googleListing.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-[0.8rem] font-semibold text-burnt-light underline decoration-burnt-light/40 underline-offset-4 hover:text-white"
                  >
                    View on Google Maps
                    <ArrowUpRight className="size-3" aria-hidden="true" />
                  </a>
                </address>
              </div>
            </div>
          </div>

          {/* links */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-[0.78rem] font-bold uppercase tracking-[0.18em] text-white">
              Explore
            </h2>
            <ul className="mt-4 space-y-1 text-[0.875rem]">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="inline-block py-[7px] leading-tight transition-colors hover:text-burnt-light">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display text-[0.78rem] font-bold uppercase tracking-[0.18em] text-white">
              Roofing services
            </h2>
            <ul className="mt-4 space-y-1 text-[0.875rem]">
              {services.slice(0, 10).map((s) => (
                <li key={s.slug}>
                  <Link
                    to={s.hasPage ? `/services/${s.slug}` : "/services"}
                    className="inline-block py-[7px] leading-tight transition-colors hover:text-burnt-light"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* hours + reviews */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-[0.78rem] font-bold uppercase tracking-[0.18em] text-white">
              Opening hours
            </h2>
            <ul className="mt-5 space-y-2 text-[0.85rem]">
              {site.hours.map((h) => (
                <li key={h.days} className="flex items-start justify-between gap-3 border-b border-white/8 pb-2">
                  <span className="text-white/55">{h.days}</span>
                  <span className="text-right font-medium text-white/85">{h.time}</span>
                </li>
              ))}
            </ul>

            <h2 className="mt-8 font-display text-[0.78rem] font-bold uppercase tracking-[0.18em] text-white">
              Find us on
            </h2>
            <ul className="mt-4 space-y-2">
              {reviewPlatforms.map((p) => (
                <li key={p.name}>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-2 rounded-sm border border-white/12 px-3 py-2 text-[0.8rem] transition-colors hover:border-burnt/50 hover:bg-white/5"
                  >
                    <span className="font-medium text-white/85">{p.name}</span>
                    <span className="flex items-center gap-1.5 text-white/50">
                      {p.scoreLabel} {p.scoreScale}
                      <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 flex items-start gap-2 text-[0.7rem] leading-relaxed text-white/35">
              <Clock className="mt-px size-3 shrink-0" aria-hidden="true" />
              Ratings and review counts are as displayed on each platform at the time of publication.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-[0.78rem] text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© {year} R.S.M. Roofing Bristol. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/privacy" className="inline-block py-1.5 transition-colors hover:text-white">
              Privacy &amp; Cookie Policy
            </Link>
            <Link to="/sitemap" className="inline-block py-1.5 transition-colors hover:text-white">
              Sitemap
            </Link>
            <span className="text-white/25">Roofing contractor · Bristol, BS34 8AP</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
