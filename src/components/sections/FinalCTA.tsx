import { Phone } from "lucide-react";
import { Img, Reveal } from "../ui/Img";
import { ButtonLink } from "../ui/Button";
import { WhatsAppIcon } from "../ui/icons";
import { site } from "../../data/site";

export function FinalCTA({
  headline = "Need a Reliable Roofer in Bristol?",
  body = "Get in touch with R.S.M. Roofing to discuss your roofing requirements and request a free, no-obligation quote.",
}: {
  headline?: string;
  body?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy" aria-labelledby="cta-heading">
      <div className="absolute inset-0">
        <Img
          base="/images/cta-band"
          widths={[1200, 1800]}
          alt="Roof stripped back to battens during an R.S.M. Roofing re-roof in Bristol"
          tone="#142331"
          sizes="100vw"
          wrapperClassName="h-full w-full"
          imgClassName="object-cover opacity-[0.28]"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/92 to-navy/70" aria-hidden="true" />
      <div className="absolute inset-0 bg-blueprint opacity-40" aria-hidden="true" />

      <div className="container-wide relative py-16 md:py-24 lg:py-28">
        <div className="max-w-3xl">
          <Reveal>
            <p className="eyebrow text-burnt-light">Free quotations</p>
          </Reveal>
          <Reveal delay={70}>
            <h2 id="cta-heading" className="mt-4 text-[clamp(1.9rem,5vw,3.6rem)] leading-[1.02] text-white">
              {headline}
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 max-w-xl text-[0.95rem] leading-[1.8] text-white/65 md:text-[1.0625rem]">{body}</p>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink to="/quote" variant="primary" size="lg" withArrow>
                Request a Free Quote
              </ButtonLink>
              <ButtonLink href={site.phoneHref} variant="outlineLight" size="lg" arrowIcon={<Phone className="size-4" strokeWidth={2.2} aria-hidden="true" />}>
                Call {site.phoneDisplay}
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={260}>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.78rem] text-white/50">
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-2 transition-colors hover:text-white"
              >
                <WhatsAppIcon className="size-4" />
                WhatsApp us
              </a>
              <span className="hidden size-1 rounded-full bg-white/25 sm:block" aria-hidden="true" />
              <a href={site.emailHref} className="inline-flex min-h-[36px] items-center transition-colors hover:text-white">
                {site.email}
              </a>
              <span className="hidden size-1 rounded-full bg-white/25 sm:block" aria-hidden="true" />
              <span>Mon–Fri 8am–6pm · Sat 9am–1pm</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
