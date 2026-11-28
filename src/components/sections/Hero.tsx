import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Phone, ShieldCheck } from "lucide-react";
import { Img } from "../ui/Img";
import { site } from "../../data/site";
import { usePrefersReducedMotion } from "../../lib/hooks";

const trustPoints = ["No deposit required", "Pay on completion", "Roofing work guaranteed"];

export function Hero() {
  const reduced = usePrefersReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-navy" aria-label="R.S.M. Roofing Bristol">
      {/* media */}
      <div className="absolute inset-0">
        <Img
          base="/images/hero"
          widths={[1400, 2000]}
          alt="Freshly completed clay tiled roof with a Velux roof window, installed by R.S.M. Roofing in Bristol"
          eager
          tone="#101d28"
          sizes="100vw"
          wrapperClassName="h-full w-full"
          imgClassName={`h-full w-full object-cover object-[62%_38%] ${reduced ? "" : "hero-media"}`}
        />
      </div>
      {/* overlays for legibility + cinematic grade */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/25" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-navy/45" aria-hidden="true" />
      <div className="absolute inset-0 bg-blueprint opacity-[0.35]" aria-hidden="true" />

      <div className="container-wide relative flex min-h-[clamp(600px,88svh,900px)] flex-col justify-end pb-24 pt-24 md:pb-24 md:pt-32 lg:justify-center lg:pb-28 lg:pt-32">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 anim-rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-white/85 backdrop-blur-sm">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-burnt opacity-75" />
                <span className="relative inline-flex size-1.5 rounded-full bg-burnt" />
              </span>
              Bristol &amp; the BS postcode area
            </span>
            <span className="text-[0.7rem] font-medium uppercase tracking-[0.16em] text-white/45">
              Residential roofing contractors
            </span>
          </div>

          <h1
            className="mt-6 text-[clamp(2.4rem,7.2vw,5.2rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-white anim-rise"
            style={{ animationDelay: "90ms" }}
          >
            Quality Roofing.
            <br />
            <span className="relative inline-block">
              Built on Trust.
              <span
                className="absolute -bottom-1 left-0 h-[3px] w-full origin-left bg-burnt anim-draw md:h-[4px]"
                style={{ animationDelay: "700ms" }}
                aria-hidden="true"
              />
            </span>
          </h1>

          <p
            className="mt-7 max-w-xl text-[0.9875rem] leading-[1.75] text-white/75 md:text-[1.0625rem] anim-rise"
            style={{ animationDelay: "180ms" }}
          >
            Professional roofing services across Bristol. From roof repairs and replacements to flat
            roofing and specialist installations, R.S.M. Roofing delivers dependable workmanship you
            can trust.
          </p>

          <div
            className="mt-9 flex flex-col gap-3 anim-rise sm:flex-row sm:items-center"
            style={{ animationDelay: "260ms" }}
          >
            <Link
              to="/quote"
              className="group/btn inline-flex items-center justify-center gap-2.5 rounded-sm bg-burnt px-7 py-4 text-[0.9375rem] font-semibold text-white shadow-[0_18px_44px_-18px_rgba(217,119,54,0.9)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-burnt-dark"
            >
              Request a Free Quote
              <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" strokeWidth={2.2} aria-hidden="true" />
            </Link>
            <a
              href={site.phoneHref}
              className="group/btn inline-flex items-center justify-center gap-2.5 rounded-sm border border-white/30 px-7 py-4 text-[0.9375rem] font-semibold text-white backdrop-blur-[2px] transition-all duration-300 hover:border-white hover:bg-white hover:text-navy"
            >
              <Phone className="size-4" strokeWidth={2} aria-hidden="true" />
              Call {site.phoneDisplay}
            </a>
          </div>

          <ul
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 anim-rise"
            style={{ animationDelay: "340ms" }}
          >
            {trustPoints.map((point) => (
              <li key={point} className="flex items-center gap-2 text-[0.78rem] font-medium text-white/65">
                <CheckCircle2 className="size-3.5 shrink-0 text-teal-soft" strokeWidth={2.4} aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        {/* floating trust card, desktop only */}
        <div
          className="pointer-events-none absolute bottom-24 right-10 hidden w-[262px] anim-rise lg:block xl:right-14"
          style={{ animationDelay: "520ms" }}
        >
          <div className="rounded-sm border border-white/15 bg-navy/55 p-5 backdrop-blur-md">
            <ShieldCheck className="size-6 text-burnt-light" strokeWidth={1.6} aria-hidden="true" />
            <p className="mt-3 font-display text-[0.95rem] font-bold leading-tight text-white">
              Guarantees advertised up to 15 years
            </p>
            <p className="mt-2 text-[0.72rem] leading-relaxed text-white/55">
              Terms depend on the work undertaken and are confirmed in writing with your quotation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
