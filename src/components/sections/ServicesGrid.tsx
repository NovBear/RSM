import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { services } from "../../data/services";
import { SectionHeading } from "../ui/SectionHeading";
import { Img, Reveal } from "../ui/Img";
import { ButtonLink } from "../ui/Button";

export function ServiceCard({
  service,
  index,
  priority = false,
}: {
  service: (typeof services)[number];
  index: number;
  priority?: boolean;
}) {
  const href = service.hasPage ? `/services/${service.slug}` : "/services";
  return (
    <Reveal
      as="li"
      delay={Math.min(index * 60, 300)}
      className="group relative flex flex-col overflow-hidden border border-navy/10 bg-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-navy/20 hover:shadow-[0_28px_60px_-32px_rgba(20,35,49,0.32)]"
    >
      <Link to={href} className="relative block overflow-hidden" tabIndex={-1} aria-hidden="true">
        <Img
          base={service.image.replace(/-\d+\.(?:webp|jpg)$/, "")}
          widths={[700, 1100]}
          alt={service.imageAlt}
          eager={priority}
          sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
          className="aspect-[16/11] w-full"
          imgClassName="transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.055]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/55 via-navy/5 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90"
          aria-hidden="true"
        />
        <span className="absolute left-4 top-4 inline-flex h-6 items-center rounded-full bg-navy/70 px-2.5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-white/85 backdrop-blur-sm">
          {String(index + 1).padStart(2, "0")}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="flex items-center font-display text-[1.0625rem] font-bold leading-tight text-navy">
          <Link to={href} className="inline-flex min-h-[44px] items-center py-1 transition-colors hover:text-burnt">
            {service.title}
          </Link>
        </h3>
        <p className="mt-2.5 flex-1 text-[0.83rem] leading-[1.7] text-navy/60">{service.summary}</p>
        <Link
          to={href}
          className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-[0.75rem] font-bold uppercase tracking-[0.12em] text-burnt transition-colors hover:text-navy"
        >
          Learn more
          <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2.6} aria-hidden="true" />
          <span className="sr-only">about {service.title}</span>
        </Link>
      </div>
      <span
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-burnt transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
        aria-hidden="true"
      />
    </Reveal>
  );
}

export function ServicesGrid({ compact = false }: { compact?: boolean }) {
  return (
    <section className="relative bg-ivory-dark/60 py-16 md:py-24 lg:py-28" aria-labelledby="services-heading">
      <div className="container-wide">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="What we do"
            title="Complete Roofing Solutions"
            intro="Qualified and competent in every aspect of pitched and flat roofing — from a single slipped tile to a full replacement, plus guttering and leadwork."
          />
          <Reveal delay={140} className="shrink-0">
            <ButtonLink to="/services" variant="ghost" withArrow>
              All services
            </ButtonLink>
          </Reveal>
        </div>

        <ul className="mt-11 grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3 xl:gap-6">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} priority={!compact && i < 3} />
          ))}
        </ul>

        <Reveal delay={80}>
          <p className="mt-10 text-center text-[0.82rem] text-navy/50">
            Not sure which service you need?{" "}
            <Link to="/contact" className="font-semibold text-navy underline decoration-burnt decoration-2 underline-offset-4 hover:text-burnt">
              Talk to our team
            </Link>{" "}
            and we will advise honestly.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
