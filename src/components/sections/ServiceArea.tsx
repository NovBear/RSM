import { MapPin, Phone } from "lucide-react";
import { serviceAreas, site } from "../../data/site";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Img";
import { ButtonLink } from "../ui/Button";

/**
 * Service-area section with a lightweight, accessible vector map of the
 * Bristol / BS postcode area (no third-party map scripts, no tracking,
 * no invented coverage).
 */
function AreaMap() {
  return (
    <div className="relative overflow-hidden border border-navy/10 bg-navy">
      <div className="absolute inset-0 bg-blueprint opacity-40" aria-hidden="true" />
      <svg
        viewBox="0 0 480 380"
        role="img"
        aria-label="Stylised map of the Bristol area showing R.S.M. Roofing's base in Stoke Gifford and the surrounding BS postcode districts"
        className="relative h-full w-full"
      >
        <defs>
          <radialGradient id="areaGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D97736" stopOpacity="0.28" />
            <stop offset="70%" stopColor="#D97736" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#D97736" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* coverage rings */}
        <circle cx="250" cy="200" r="170" fill="url(#areaGlow)" />
        <circle cx="250" cy="200" r="168" fill="none" stroke="#7CBAB5" strokeOpacity="0.18" strokeDasharray="3 6" />
        <circle cx="250" cy="200" r="118" fill="none" stroke="#7CBAB5" strokeOpacity="0.22" strokeDasharray="3 6" />
        <circle cx="250" cy="200" r="68" fill="none" stroke="#7CBAB5" strokeOpacity="0.28" strokeDasharray="3 6" />

        {/* river Avon suggestion */}
        <path
          d="M20 232 C 90 226, 150 250, 210 238 S 330 208, 400 226 S 450 250, 470 244"
          fill="none"
          stroke="#7CBAB5"
          strokeOpacity="0.35"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* M4 / M5 suggestion */}
        <path d="M0 108 C 120 92, 250 118, 480 86" fill="none" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="6" />
        <path d="M120 0 C 132 120, 118 250, 140 380" fill="none" stroke="#ffffff" strokeOpacity="0.06" strokeWidth="6" />

        {/* base pin */}
        <g>
          <circle cx="292" cy="150" r="26" fill="#D97736" fillOpacity="0.18" />
          <circle cx="292" cy="150" r="10" fill="#D97736" />
          <circle cx="292" cy="150" r="4" fill="#F5F3EE" />
          <text x="292" y="122" textAnchor="middle" fill="#F5F3EE" fontSize="11" fontWeight="700" fontFamily="Manrope, sans-serif">
            Stoke Gifford
          </text>
          <text x="292" y="110" textAnchor="middle" fill="#7CBAB5" fontSize="8.5" fontFamily="Inter, sans-serif">
            BS34 · our base
          </text>
        </g>

        {/* area labels */}
        {[
          { x: 196, y: 208, label: "Bristol", sub: "BS1–BS2" },
          { x: 168, y: 132, label: "Clifton", sub: "BS8" },
          { x: 372, y: 196, label: "Kingswood", sub: "BS15" },
          { x: 236, y: 268, label: "Bedminster", sub: "BS3" },
          { x: 344, y: 96, label: "Bradley Stoke", sub: "BS32" },
          { x: 414, y: 148, label: "Filton", sub: "BS34" },
          { x: 96, y: 186, label: "Avonmouth", sub: "BS11" },
          { x: 150, y: 312, label: "Whitchurch", sub: "BS14" },
          { x: 404, y: 286, label: "Keynsham", sub: "BS31" },
        ].map((t) => (
          <g key={t.label}>
            <circle cx={t.x - 8} cy={t.y - 4} r="2.4" fill="#F5F3EE" fillOpacity="0.55" />
            <text x={t.x} y={t.y} fill="#F5F3EE" fillOpacity="0.82" fontSize="10.5" fontFamily="Inter, sans-serif">
              {t.label}
            </text>
            <text x={t.x} y={t.y + 11} fill="#7CBAB5" fillOpacity="0.7" fontSize="8" fontFamily="Inter, sans-serif">
              {t.sub}
            </text>
          </g>
        ))}
      </svg>
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy to-transparent p-4 pt-10">
        <p className="text-[0.68rem] leading-relaxed text-white/45">
          Stylised coverage map — not a scale drawing. Postcode districts shown indicate the published
          operating area.
        </p>
      </div>
    </div>
  );
}

export function ServiceArea() {
  return (
    <section className="relative bg-ivory py-16 md:py-24 lg:py-28" aria-labelledby="area-heading">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Where we work"
          title="Serving Bristol and Surrounding Areas"
          intro="Based in Stoke Gifford, we carry out roofing work across Bristol and the BS postcode area, into North Somerset and the South Gloucestershire parts of Greater Bristol."
        />

        <div className="mt-11 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal variant="mask">
              <AreaMap />
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <div className="space-y-6">
              {Object.values(serviceAreas).map((area, i) => (
                <Reveal key={area.title} delay={i * 90}>
                  <div className="border-l border-navy/15 pl-5">
                    <h3 className="font-display text-[1rem] font-bold text-navy">{area.title}</h3>
                    <p className="mt-1.5 text-[0.83rem] leading-relaxed text-navy/60">{area.body}</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {area.places.map((p) => (
                        <li
                          key={p}
                          className="inline-flex items-center gap-1 rounded-full bg-navy/[0.045] px-2.5 py-1 text-[0.68rem] font-medium text-navy/60"
                        >
                          <MapPin className="size-2.5 shrink-0 text-burnt" strokeWidth={2.6} aria-hidden="true" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={240}>
              <div className="mt-8 flex flex-col gap-3 border border-navy/10 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[0.8rem] font-semibold text-navy">Not sure if we cover you?</p>
                  <p className="mt-0.5 text-[0.75rem] text-navy/55">Give us a call — we will tell you straight away.</p>
                </div>
                <a
                  href={site.phoneHref}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-sm bg-navy px-4 py-2.5 text-[0.78rem] font-semibold text-white transition-colors hover:bg-slate-blue"
                >
                  <Phone className="size-3.5" aria-hidden="true" />
                  {site.phoneDisplay}
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={80}>
          <div className="mt-10">
            <ButtonLink to="/contact" variant="ghost" withArrow>
              See our address &amp; contact details
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
