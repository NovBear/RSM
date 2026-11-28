import { manufacturers } from "../../data/site";
import { Reveal } from "../ui/Img";

/**
 * Manufacturer logo strip — the brands shown on the company's original site.
 * Deliberately not described as accreditations, certifications or exclusive
 * partnerships, because none of that has been confirmed.
 */
export function ManufacturerStrip() {
  return (
    <section className="border-y border-navy/10 bg-white py-12 md:py-14" aria-labelledby="brands-heading">
      <div className="container-wide">
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-center lg:gap-14">
          <Reveal className="shrink-0 text-center lg:max-w-[220px] lg:text-left">
            <p className="eyebrow justify-center text-burnt lg:justify-start" id="brands-heading">
              Brands we work with
            </p>
            <p className="mt-2 text-[0.78rem] leading-relaxed text-navy/50">
              Materials and systems from established UK roofing manufacturers.
            </p>
          </Reveal>

          <ul className="grid w-full flex-1 grid-cols-2 items-center gap-x-8 gap-y-7 sm:grid-cols-3 lg:flex lg:justify-between lg:gap-6">
            {manufacturers.map((m, i) => (
              <Reveal
                as="li"
                key={m.name}
                delay={i * 60}
                className="flex items-center justify-center"
              >
                <img
                  src={m.logo}
                  alt={`${m.name} logo`}
                  width={m.w}
                  height={m.h}
                  loading="lazy"
                  decoding="async"
                  style={{ height: 26, width: "auto" }}
                  className="max-w-[130px] opacity-55 grayscale transition-all duration-500 hover:opacity-100 hover:grayscale-0 md:max-w-[150px]"
                />
              </Reveal>
            ))}
          </ul>
        </div>
        <p className="mt-8 text-center text-[0.68rem] leading-relaxed text-navy/35 lg:text-left">
          Manufacturer logos are reproduced from R.S.M. Roofing's own website and are the property of their
          respective owners. Their appearance indicates brands the company works with and does not imply
          accreditation, certification or an exclusive partnership.
        </p>
      </div>
    </section>
  );
}
