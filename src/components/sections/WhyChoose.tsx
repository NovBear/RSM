import { Quote } from "lucide-react";
import { Img, Reveal } from "../ui/Img";
import { SectionHeading } from "../ui/SectionHeading";
import { ButtonLink } from "../ui/Button";
import { getService } from "../../data/services";

const reasons = [
  {
    title: "Experienced team",
    body: "A well-established Bristol company with a team of highly experienced roofers who have worked on every kind of pitched and flat roof in the city.",
  },
  {
    title: "Honest advice",
    body: "We survey the roof first and tell you what actually needs doing — including when a repair is the better answer than a replacement.",
  },
  {
    title: "Quality workmanship",
    body: "Correct preparation, correct materials and correct detailing. That is what makes a roof last, and it is what our reviews keep coming back to.",
  },
  {
    title: "Competitive prices",
    body: "Realistic, competitive pricing with free no-obligation quotations — including written quotes you can keep.",
  },
  {
    title: "Guaranteed roofing work",
    body: "All roofing work is guaranteed, with guarantees advertised up to 15 years depending on the work undertaken.",
  },
  {
    title: "No deposit, pay on completion",
    body: "No deposit required and nothing to pay until the work is finished. Simple, low-risk and the way it should be.",
  },
];

export function WhyChoose() {
  const leadwork = getService("specialist-leadwork");

  return (
    <section className="relative overflow-hidden bg-navy py-16 text-white md:py-24 lg:py-28" aria-labelledby="why-heading">
      <div className="absolute inset-0 bg-blueprint opacity-70" aria-hidden="true" />
      <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-navy-800/80 to-transparent" aria-hidden="true" />

      <div className="container-wide relative grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal variant="mask">
            <div className="relative">
              <Img
                base="/images/why-choose"
                widths={[700, 1100]}
                alt="R.S.M. Roofing roofer working above newly felted and battened roof sections in Bristol"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="aspect-[4/5] w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" aria-hidden="true" />
              <div className="absolute inset-0 border border-white/10" aria-hidden="true" />
            </div>
          </Reveal>

          <Reveal delay={140}>
            <figure className="relative -mt-10 ml-4 mr-4 bg-white p-5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.55)] sm:mr-10 lg:-mt-12 lg:ml-8">
              <Quote className="size-5 text-burnt" strokeWidth={2} aria-hidden="true" />
              <blockquote className="mt-2.5 text-[0.85rem] leading-[1.7] text-navy/75">
                “Rob's communication was great throughout the job, and he went above and beyond to
                repair our roof which was full of surprises! They did a great job and I'd recommend
                them to anyone.”
              </blockquote>
              <figcaption className="mt-3 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-navy/45">
                Tommy Sadler · Google review
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <SectionHeading
            eyebrow="Why us"
            tone="dark"
            title="Why Homeowners Choose R.S.M. Roofing"
            intro="Bristol homeowners come back to us — and recommend us — because the work is done properly, the price is agreed up front and there are no surprises."
            className="max-w-xl"
          />

          <ul className="mt-10 grid gap-x-8 gap-y-0 sm:grid-cols-2">
            {reasons.map((r, i) => (
              <Reveal
                as="li"
                key={r.title}
                delay={Math.min(i * 70, 350)}
                className="group border-t border-white/12 py-5"
              >
                <div className="flex items-start gap-3.5">
                  <span className="mt-1 font-display text-[0.7rem] font-bold tabular-nums text-burnt">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-[0.95rem] font-bold leading-snug text-white">{r.title}</h3>
                    <p className="mt-1.5 text-[0.8rem] leading-[1.7] text-white/55">{r.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={120}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <ButtonLink to="/quote" variant="primary" withArrow>
                Request a Free Quote
              </ButtonLink>
              <ButtonLink to="/reviews" variant="outlineLight">
                Read customer reviews
              </ButtonLink>
            </div>
            <p className="mt-5 text-[0.72rem] leading-relaxed text-white/35">
              Looking for something more specialist?{" "}
              <a href="/services/specialist-leadwork" className="text-white/60 underline decoration-white/25 underline-offset-4 hover:text-white">
                {leadwork?.title}
              </a>{" "}
              covers lead valleys, flashings, parapets and heritage properties.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
