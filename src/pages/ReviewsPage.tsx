import { ArrowUpRight, Star } from "lucide-react";
import { PageHero } from "../components/sections/PageHero";
import { FinalCTA } from "../components/sections/FinalCTA";
import { Reveal } from "../components/ui/Img";
import { SectionHeading } from "../components/ui/SectionHeading";
import { StarIcon } from "../components/ui/icons";
import { ButtonLink } from "../components/ui/Button";
import { reviewPlatforms, site } from "../data/site";
import { reviews, reviewSourceLinks } from "../data/reviews";
import { useSeo } from "../lib/seo";

export default function ReviewsPage() {
  useSeo({
    title: "Reviews | R.S.M. Roofing Bristol Customer Reviews",
    description:
      "Genuine customer reviews of R.S.M. Roofing Bristol, reproduced from Google and Checkatrade with links to the original listings.",
    path: "/reviews",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Reviews", path: "/reviews" },
    ],
  });

  return (
    <>
      <PageHero
        eyebrow="Reviews"
        title="What our customers say"
        intro="R.S.M. Roofing is rated 4.9 out of 5 from 108 Google reviews. The reviews quoted below are reproduced word for word as the customer published them, with a link straight to the platform they came from."
        image="/images/project-leadwork-1100.webp"
        imageBase="/images/project-leadwork"
        widths={[700, 1100]}
        imageAlt="Lead valley and flashing detail on a Bristol roof"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Reviews", path: "/reviews" },
        ]}
      >
        <ButtonLink to="/quote" variant="primary" withArrow>
          Request a Free Quote
        </ButtonLink>
      </PageHero>

      {/* platform scores */}
      <section className="border-b border-navy/10 bg-white py-10" aria-label="Review platform scores">
        <div className="container-wide">
          <ul className="grid gap-4 md:grid-cols-3">
            {reviewPlatforms.map((p, i) => (
              <Reveal as="li" key={p.name} delay={i * 70}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col justify-between gap-4 border border-navy/10 p-5 transition-all duration-400 hover:-translate-y-0.5 hover:border-navy/25 hover:shadow-[0_20px_44px_-30px_rgba(20,35,49,0.4)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-display text-[0.95rem] font-bold text-navy">{p.name}</p>
                      <p className="mt-0.5 text-[0.72rem] text-navy/45">{p.countLabel}</p>
                    </div>
                    <img src={p.badge} alt="" aria-hidden="true" className="h-8 w-auto rounded-sm" loading="lazy" />
                  </div>
                  <div className="flex items-end justify-between gap-3">
                    <p className="flex items-baseline gap-1">
                      <span className="font-display text-[1.9rem] font-extrabold leading-none text-navy">{p.scoreLabel}</span>
                      <span className="text-[0.8rem] font-medium text-navy/45">{p.scoreScale}</span>
                    </p>
                    <span className="flex items-center gap-1 text-[0.72rem] font-semibold text-burnt">
                      View reviews
                      <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </ul>
          <div className="mt-5 flex flex-col gap-3 border border-navy/10 bg-ivory/60 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[0.78rem] leading-relaxed text-navy/60">
              <span className="font-semibold text-navy">4.9 from 108 reviews on Google.</span> Read them, and
              leave your own, on the business's Google listing. Registered in England as R.S.M. Roofing Ltd,
              company no. <a href={site.company.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-burnt hover:underline">{site.company.number}</a>,
              incorporated {site.company.incorporated}.
            </p>
            <a
              href={site.googleListing.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-sm bg-navy px-4 py-2.5 text-[0.78rem] font-semibold text-white transition-colors hover:bg-slate-blue"
            >
              Open the Google listing
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
          <p className="mt-4 text-[0.7rem] leading-relaxed text-navy/40">
            Scores and review counts are read from each platform's own public listing and the Google Business
            profile at the time of publication — Google 4.9 (108 reviews) and Checkatrade 9.94 (42 reviews).
            Please tap through for the live figures. Reviews appear here word for word, and we publish no
            review markup in structured data.
          </p>
        </div>
      </section>

      {/* all reviews */}
      <section className="bg-ivory py-16 md:py-24">
        <div className="container-wide">
          <SectionHeading
            eyebrow="In their words"
            title="Recent customer reviews"
            intro="Every review below is reproduced as published, with names and dates as displayed on the original platform."
          />

          <ul className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {reviews.map((r, i) => (
              <Reveal as="li" key={`${r.name}-${r.date}-${i}`} delay={Math.min(i * 50, 300)}>
                <article className="flex h-full flex-col border border-navy/10 bg-white p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex gap-0.5" aria-label="Rated 5 out of 5">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <StarIcon key={s} className="size-3.5 text-burnt" />
                      ))}
                    </div>
                    <a
                      href={reviewSourceLinks[r.source]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-navy/35 transition-colors hover:text-burnt"
                    >
                      {r.source}
                      <ArrowUpRight className="size-2.5" aria-hidden="true" />
                    </a>
                  </div>
                  <blockquote className="mt-4 flex-1 text-[0.875rem] leading-[1.75] text-navy/75">
                    “{r.text}”
                  </blockquote>
                  <footer className="mt-6 flex items-end justify-between gap-3 border-t border-navy/10 pt-4">
                    <div>
                      <p className="font-display text-[0.85rem] font-bold text-navy">{r.name}</p>
                      <p className="mt-0.5 text-[0.7rem] text-navy/45">{r.date}</p>
                    </div>
                    {r.topic && (
                      <span className="rounded-full bg-navy/[0.05] px-2.5 py-1 text-[0.62rem] font-semibold text-navy/55">
                        {r.topic}
                      </span>
                    )}
                  </footer>
                </article>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={80}>
            <div className="mt-10 flex flex-col items-start justify-between gap-5 border border-navy/10 bg-white p-6 sm:flex-row sm:items-center">
              <div>
                <p className="flex items-center gap-2 font-display text-[1rem] font-bold text-navy">
                  <Star className="size-4 text-burnt" aria-hidden="true" />
                  Read them where they were written
                </p>
                <p className="mt-1.5 max-w-xl text-[0.82rem] leading-relaxed text-navy/55">
                  We don't host a walled garden of testimonials — the full history, including any reviews we
                  would rather forget, is public on Google and Checkatrade.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2.5">
                <a
                  href={reviewSourceLinks.Google}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm bg-navy px-4 py-2.5 text-[0.78rem] font-semibold text-white hover:bg-slate-blue"
                >
                  Google reviews <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
                <a
                  href={reviewSourceLinks.Checkatrade}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-navy/20 px-4 py-2.5 text-[0.78rem] font-semibold text-navy hover:bg-navy/[0.04]"
                >
                  Checkatrade <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          <p className="mt-5 text-[0.7rem] leading-relaxed text-navy/40">
            Reviews are the words of the customers who left them. No reviews, names, ratings or counts on this
            page have been written, edited or generated by R.S.M. Roofing. To leave feedback, use the platform
            links above or call {site.phoneDisplay}.
          </p>
        </div>
      </section>

      <FinalCTA
        headline="Join the customers who recommend us"
        body="Tell us about your roof and we will arrange a free survey and a written quotation — no deposit, no obligation."
      />
    </>
  );
}
