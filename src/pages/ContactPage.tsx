import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "../components/sections/PageHero";
import { QuoteForm } from "../components/forms/QuoteForm";
import { StarIcon, WhatsAppIcon } from "../components/ui/icons";
import { Reveal } from "../components/ui/Img";
import { SectionHeading } from "../components/ui/SectionHeading";
import { site } from "../data/site";
import { useSeo } from "../lib/seo";
import { roofingContractorSchema } from "../lib/schema";

/**
 * The map is keyed to R.S.M. Roofing's verified Google Business listing (not a
 * loose text search), so the pin and the business details are the real ones.
 */
const mapEmbed = site.googleListing.embedHref;


export default function ContactPage() {
  useSeo({
    title: "Contact R.S.M. Roofing Bristol | Call 07568 911 656",
    description:
      "Contact R.S.M. Roofing Bristol — call 07568 911 656, WhatsApp, email rsmroofingbristol@outlook.com or request a free roofing quote online. Harding Road, Stoke Gifford, Bristol BS34 8AP.",
    path: "/contact",
    jsonLd: roofingContractorSchema,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ],
  });

  const contactCards = [
    {
      icon: Phone,
      label: "Call the team",
      value: site.phoneDisplay,
      href: site.phoneHref,
      note: "Leave a voicemail outside hours and we will call you back.",
      primary: true,
    },
    {
      icon: WhatsAppIcon,
      label: "WhatsApp",
      value: site.phoneDisplay,
      href: site.whatsappHref,
      note: "Send photos of the roof straight from your phone.",
    },
    {
      icon: Mail,
      label: "Email",
      value: site.email,
      href: site.emailHref,
      note: "Attach photos or drawings if you have them.",
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your roof"
        intro="Call, WhatsApp, email or send the form below. Free, no-obligation quotations across Bristol and the BS postcode area."
        image="/images/project-flat-roof-1400.webp"
        imageBase="/images/project-flat-roof"
        widths={[900, 1400]}
        imageAlt="Flat roof installation in Bristol with the city's terraces in the background"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
        aspect="min-h-[40vh] md:min-h-[46vh]"
      />

      {/* contact channels */}
      <section className="border-b border-navy/10 bg-white py-10" aria-label="Ways to get in touch">
        <div className="container-wide">
          <ul className="grid gap-4 md:grid-cols-3">
            {contactCards.map(({ icon: Icon, label, value, href, note, primary }, i) => (
              <Reveal as="li" key={label} delay={i * 70}>
                <a
                  href={href}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`group flex h-full flex-col gap-3 border p-5 transition-all duration-400 hover:-translate-y-0.5 ${
                    primary
                      ? "border-navy bg-navy text-white hover:shadow-[0_24px_50px_-28px_rgba(20,35,49,0.7)]"
                      : "border-navy/10 bg-white hover:border-navy/25 hover:shadow-[0_20px_44px_-30px_rgba(20,35,49,0.4)]"
                  }`}
                >
                  <span
                    className={`inline-flex size-10 items-center justify-center rounded-sm ${
                      primary ? "bg-white/10 text-burnt-light" : "bg-navy/[0.05] text-burnt"
                    }`}
                  >
                    <Icon className="size-[18px]" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <div>
                    <p className={`text-[0.68rem] font-bold uppercase tracking-[0.14em] ${primary ? "text-white/50" : "text-navy/40"}`}>
                      {label}
                    </p>
                    <p className={`mt-1 font-display text-[1rem] font-bold tracking-tight ${primary ? "text-white" : "text-navy"} break-all`}>
                      {value}
                    </p>
                    <p className={`mt-1.5 text-[0.75rem] leading-relaxed ${primary ? "text-white/50" : "text-navy/50"}`}>
                      {note}
                    </p>
                  </div>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* form + details */}
      <section className="bg-ivory py-14 md:py-20">
        <div className="container-wide grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div id="quote-section" className="scroll-mt-28">
              <QuoteForm />
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal>
              <div className="border border-navy/10 bg-white p-6">
                <h2 className="font-display text-[1.05rem] font-bold text-navy">R.S.M. Roofing Bristol</h2>
                <address className="mt-4 flex items-start gap-3 not-italic text-[0.875rem] leading-relaxed text-navy/70">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-burnt" aria-hidden="true" />
                  <span>
                    {site.addressLines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </span>
                </address>

                <div className="mt-5 space-y-2.5 border-t border-navy/10 pt-5 text-[0.875rem]">
                  <a href={site.phoneHref} className="flex items-center gap-3 font-semibold text-navy hover:text-burnt">
                    <Phone className="size-4 shrink-0 text-burnt" aria-hidden="true" />
                    {site.phoneDisplay}
                  </a>
                  <a href={site.emailHref} className="flex items-center gap-3 break-all text-navy/70 hover:text-burnt">
                    <Mail className="size-4 shrink-0 text-burnt" aria-hidden="true" />
                    {site.email}
                  </a>
                  <a
                    href={site.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-navy/70 hover:text-burnt"
                  >
                    <WhatsAppIcon className="size-4 shrink-0 text-burnt" />
                    Message us on WhatsApp
                  </a>
                </div>

                <div className="mt-5 border-t border-navy/10 pt-5">
                  <p className="flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-navy/40">
                    <Clock className="size-3.5" aria-hidden="true" /> Opening hours
                  </p>
                  <ul className="mt-3 space-y-1.5 text-[0.82rem]">
                    {site.hours.map((h) => (
                      <li key={h.days} className="flex items-center justify-between gap-3">
                        <span className="text-navy/55">{h.days}</span>
                        <span className="font-medium text-navy">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 border-t border-navy/10 pt-3 text-[0.72rem] leading-relaxed text-navy/45">
                    Leaks and storm damage get answered outside these hours where possible — call rather than
                    email if water is coming in.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="mt-5 overflow-hidden border border-navy/10">
                <iframe
                  title="Google map of R.S.M. Roofing Bristol's business listing at Harding Road, Stoke Gifford, Bristol BS34 8AP"
                  src={mapEmbed}
                  width="100%"
                  height="300"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  style={{ border: 0, display: "block", filter: "grayscale(0.35) contrast(1.05)" }}
                />
                <div className="bg-white px-4 py-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[0.75rem] text-navy/55">Harding Road, Stoke Gifford, Bristol BS34 8AP</p>
                    <a
                      href={site.googleListing.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[0.72rem] font-semibold text-burnt hover:underline"
                    >
                      Open the Google listing →
                    </a>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-navy/10 pt-2 text-[0.72rem] text-navy/55">
                    <span className="inline-flex items-center gap-1 font-semibold text-navy">
                      <StarIcon className="size-3 text-burnt" /> 4.9 / 5
                    </span>
                    <span>108 Google reviews</span>
                    <a
                      href={site.googleListing.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-burnt hover:underline"
                    >
                      Read reviews
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-5 border-l-2 border-burnt bg-white/70 p-5">
                <p className="text-[0.8rem] font-semibold text-navy">Roofing emergency?</p>
                <p className="mt-1.5 text-[0.8rem] leading-relaxed text-navy/60">
                  If water is coming in, call rather than email — it is the fastest way to reach us.{" "}
                  <a href={site.phoneHref} className="font-semibold text-burnt underline underline-offset-2">
                    {site.phoneDisplay}
                  </a>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Service area"
            title="Based in Bristol, working across the BS postcodes"
            intro="You will find us in Stoke Gifford, just north of the city. We cover Bristol and the BS postcode area, plus North Somerset and the South Gloucestershire parts of Greater Bristol."
          />
          <p className="mt-5 max-w-2xl text-[0.85rem] leading-relaxed text-navy/55">
            Not sure whether we reach you? Call{" "}
            <a href={site.phoneHref} className="font-semibold text-navy underline decoration-burnt decoration-2 underline-offset-4">
              {site.phoneDisplay}
            </a>{" "}
            and we will tell you straight away.
          </p>
        </div>
      </section>
    </>
  );
}
