import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { featuredReviews, reviewSourceLinks, type Review } from "../../data/reviews";
import { reviewPlatforms } from "../../data/site";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Img";
import { StarIcon } from "../ui/icons";
import { usePrefersReducedMotion } from "../../lib/hooks";

function Avatars() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex -space-x-2.5" aria-hidden="true">
        {["#D97736", "#24394A", "#2F949B", "#7CBAB5"].map((c, i) => (
          <span
            key={c}
            className="inline-flex size-8 items-center justify-center rounded-full border-2 border-ivory text-[0.62rem] font-bold text-white"
            style={{ backgroundColor: c }}
          >
            {["SD", "TS", "AF", "JP"][i]}
          </span>
        ))}
      </div>
      <p className="text-[0.78rem] leading-tight text-navy/60">
        <span className="font-semibold text-navy">4.9 / 5 on Google</span>
        <br />
        from 108 reviews
      </p>
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="flex h-full flex-col border border-navy/10 bg-white p-6 transition-shadow duration-500 hover:shadow-[0_24px_50px_-30px_rgba(20,35,49,0.3)] md:p-7">
      <div className="flex items-center justify-between gap-3">
        <div className="flex gap-0.5" aria-label="Rated 5 out of 5">
          {Array.from({ length: 5 }).map((_, i) => (
            <StarIcon key={i} className="size-3.5 text-burnt" />
          ))}
        </div>
        <span className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-navy/35">{review.source}</span>
      </div>

      <blockquote className="mt-4 flex-1 text-[0.875rem] leading-[1.75] text-navy/75">
        “{review.text}”
      </blockquote>

      <footer className="mt-6 flex items-end justify-between gap-3 border-t border-navy/10 pt-4">
        <div>
          <p className="font-display text-[0.85rem] font-bold text-navy">{review.name}</p>
          <p className="mt-0.5 text-[0.7rem] text-navy/45">{review.date}</p>
        </div>
        {review.topic && (
          <span className="rounded-full bg-navy/[0.05] px-2.5 py-1 text-[0.62rem] font-semibold text-navy/55">
            {review.topic}
          </span>
        )}
      </footer>
    </article>
  );
}

export function Testimonials({ variant = "home" }: { variant?: "home" | "page" }) {
  const [page, setPage] = useState(0);
  const reduced = usePrefersReducedMotion();
  const timer = useRef<number | undefined>(undefined);

  // Desktop shows 3 cards at a time.
  const [perView, setPerView] = useState(3);
  useEffect(() => {
    const update = () => setPerView(window.innerWidth < 768 ? 1 : window.innerWidth < 1280 ? 2 : 3);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const pages = Math.max(1, Math.ceil(featuredReviews.length / perView));
  const visible = useMemo(
    () => featuredReviews.slice(page * perView, page * perView + perView),
    [page, perView],
  );

  const next = useCallback(() => setPage((p) => (p + 1) % pages), [pages]);
  const prev = () => setPage((p) => (p - 1 + pages) % pages);

  useEffect(() => {
    if (reduced) return;
    timer.current = window.setInterval(next, 7000);
    return () => window.clearInterval(timer.current);
  }, [next, reduced]);

  useEffect(() => {
    if (page > pages - 1) setPage(0);
  }, [pages, page]);

  const pause = () => window.clearInterval(timer.current);
  const resume = () => {
    if (reduced) return;
    window.clearInterval(timer.current);
    timer.current = window.setInterval(next, 7000);
  };

  return (
    <section className="relative bg-ivory-dark/50 py-16 md:py-24 lg:py-28" aria-labelledby="reviews-heading">
      <div className="container-wide">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Customer reviews"
            title="What Our Customers Say"
            intro="We consistently earn five-star reviews from customers on Google and Checkatrade, who praise the standard of both our workmanship and our customer service."
          />
          <Reveal delay={140} className="flex flex-col items-start gap-4 lg:items-end">
            <Avatars />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous reviews"
                className="inline-flex size-10 items-center justify-center rounded-sm border border-navy/20 text-navy transition-colors hover:bg-navy hover:text-white"
              >
                <ChevronLeft className="size-4" strokeWidth={2.2} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next reviews"
                className="inline-flex size-10 items-center justify-center rounded-sm border border-navy/20 text-navy transition-colors hover:bg-navy hover:text-white"
              >
                <ChevronRight className="size-4" strokeWidth={2.2} aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>

        <div
          className="mt-10 min-h-[290px]"
          onMouseEnter={pause}
          onMouseLeave={resume}
          onFocus={pause}
          onBlur={resume}
          aria-live="polite"
        >
          <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((review) => (
              <li key={`${review.name}-${review.date}-${page}`} className="anim-fade">
                <ReviewCard review={review} />
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-5 border-t border-navy/10 pt-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPage(i)}
                aria-label={`Go to review page ${i + 1}`}
                aria-current={page === i}
                className={`h-1 rounded-full transition-all duration-300 ${
                  page === i ? "w-7 bg-burnt" : "w-3 bg-navy/20 hover:bg-navy/40"
                }`}
              />
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.75rem]">
            {reviewPlatforms.map((p) => (
              <a
                key={p.name}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.name}: ${p.scoreLabel} ${p.scoreScale} from ${p.countLabel} — opens the live listing`}
                className="group inline-flex items-center gap-1.5 font-semibold text-navy/60 transition-colors hover:text-burnt"
              >
                {p.name} {p.scoreLabel}
                <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {variant === "home" && (
          <p className="mt-4 text-[0.7rem] leading-relaxed text-navy/35">
            Reviews are reproduced as published by customers on Google and Checkatrade, with names and dates
            as displayed. Read them in full at{" "}
            <a
              href={reviewSourceLinks.Google}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-navy/20 underline-offset-2 hover:text-navy"
            >
              Google
            </a>
            .
          </p>
        )}
      </div>
    </section>
  );
}
