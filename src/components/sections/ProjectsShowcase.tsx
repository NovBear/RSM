import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Expand } from "lucide-react";
import { projects, projectCategories, type ProjectCategory } from "../../data/projects";
import { SectionHeading } from "../ui/SectionHeading";
import { Img, Reveal } from "../ui/Img";
import { ButtonLink } from "../ui/Button";
import { Lightbox } from "../ui/Lightbox";
import { BeforeAfter } from "../ui/BeforeAfter";

const featured = projects.slice(0, 5);
const baseOf = (p: string) => p.replace(/-\d+\.(?:webp|jpg)$/, "");
const widthsFor = (project: { image: string; availableWidths?: number[] }) =>
  project.availableWidths ?? (/-(900|1200|1400|1500)\./.exec(project.image) ? [900, 1500] : [700, 1100]);

export function ProjectsShowcase({
  withFilters = false,
  limit,
}: {
  withFilters?: boolean;
  limit?: number;
}) {
  const [filter, setFilter] = useState<ProjectCategory | "All">("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const list = (withFilters ? projects.filter((p) => filter === "All" || p.category === filter) : featured).slice(
    0,
    limit ?? (withFilters ? projects.length : 5),
  );

  const lightboxItems = list.map((p) => ({
    src: p.image,
    alt: p.alt,
    title: p.title,
    caption: p.credit === "stock" ? p.stockNote : p.description,
    category: p.category,
  }));

  const heroProject = projects[0];

  return (
    <section className="relative bg-ivory py-16 md:py-24 lg:py-28" aria-labelledby="work-heading">
      <div className="container-wide">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Our recent work"
            title="Our Recent Roofing Work"
            intro="Re-roofs, flat roofs, leadwork and repairs carried out across Bristol. Every photograph below was taken on an R.S.M. Roofing job or is clearly labelled as a temporary reference image."
          />
          <Reveal delay={140} className="shrink-0">
            <ButtonLink to="/our-work" variant="ghost" withArrow>
              View full portfolio
            </ButtonLink>
          </Reveal>
        </div>

        {withFilters && (
          <Reveal delay={60}>
            <div className="mt-9 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
              {(["All", ...projectCategories] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setFilter(c as ProjectCategory | "All");
                    setLightbox(null);
                  }}
                  aria-pressed={filter === c}
                  className={`rounded-sm border px-3.5 py-2 text-[0.75rem] font-semibold transition-all duration-300 ${
                    filter === c
                      ? "border-navy bg-navy text-white"
                      : "border-navy/15 text-navy/65 hover:border-navy/40 hover:text-navy"
                  }`}
                >
                  {c}
                  <span className="ml-1.5 text-[0.65rem] opacity-50">
                    {c === "All" ? projects.length : projects.filter((p) => p.category === c).length}
                  </span>
                </button>
              ))}
            </div>
          </Reveal>
        )}

        {/* hero project + before/after */}
        {!withFilters && (
          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            <Reveal variant="mask" className="lg:col-span-7">
              <button
                type="button"
                onClick={() => setLightbox(0)}
                className="group relative block w-full overflow-hidden text-left"
                aria-label={`Open image: ${heroProject.title}`}
              >
                <Img
                  base={baseOf(heroProject.image)}
                  widths={widthsFor(heroProject)}
                  alt={heroProject.alt}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="aspect-[3/2] w-full"
                  imgClassName="transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
                  <span className="inline-flex rounded-full bg-burnt px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-white">
                    {heroProject.category}
                  </span>
                  <h3 className="mt-3 font-display text-[1.15rem] font-bold leading-tight text-white md:text-[1.35rem]">
                    {heroProject.title}
                  </h3>
                  <p className="mt-1.5 max-w-lg text-[0.8rem] leading-relaxed text-white/65">
                    {heroProject.description}
                  </p>
                </div>
                <span className="absolute right-4 top-4 inline-flex size-9 items-center justify-center rounded-full bg-navy/60 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="size-4" aria-hidden="true" />
                </span>
              </button>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-5">
              <div className="flex h-full flex-col border border-navy/10 bg-white p-4 md:p-5">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-burnt">
                    Before &amp; after
                  </p>
                  <p className="text-[0.68rem] text-navy/40">Same roof, same job</p>
                </div>
                <BeforeAfter
                  before={heroProject.before!}
                  after={heroProject.after!}
                  beforeAlt={heroProject.beforeAlt!}
                  afterAlt={heroProject.afterAlt!}
                  className="flex-1"
                />
                <p className="mt-4 text-[0.78rem] leading-relaxed text-navy/60">
                  A full re-roof: old covering stripped back to bare battens, rebuilt with new membrane
                  and treated battens, then re-covered and finished around the existing Velux window.
                </p>
                <Link
                  to="/our-work"
                  className="mt-4 inline-flex items-center gap-1.5 text-[0.72rem] font-bold uppercase tracking-[0.12em] text-navy transition-colors hover:text-burnt"
                >
                  See the full portfolio
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        )}

        {/* grid of remaining projects */}
        <ul className={`mt-5 grid gap-5 sm:grid-cols-2 ${withFilters ? "lg:grid-cols-3" : "lg:grid-cols-3"}`}>
          {(withFilters ? list : featured.slice(1)).map((p, i) => (
            <Reveal as="li" key={p.id} delay={Math.min(i * 70, 280)}>
              <button
                type="button"
                onClick={() => setLightbox((withFilters ? list : featured.slice(1)).findIndex((x) => x.id === p.id))}
                className="group relative block w-full overflow-hidden text-left"
                aria-label={`Open image: ${p.title}`}
              >
                <Img
                  base={baseOf(p.image)}
                  widths={widthsFor(p)}
                  alt={p.alt}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                  className="aspect-[4/3] w-full"
                  imgClassName="transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/15 to-transparent opacity-90 transition-opacity duration-500" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                  <p className="text-[0.6rem] font-bold uppercase tracking-[0.14em] text-burnt-light">{p.category}</p>
                  <h3 className="mt-1.5 font-display text-[0.95rem] font-bold leading-tight text-white">{p.title}</h3>
                  <p className="mt-1 line-clamp-2 text-[0.72rem] leading-relaxed text-white/55">{p.description}</p>
                </div>
                <span className="absolute right-3 top-3 inline-flex size-8 items-center justify-center rounded-full bg-navy/60 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="size-3.5" aria-hidden="true" />
                </span>
                {p.credit === "stock" && (
                  <span className="absolute left-3 top-3 rounded-full bg-white/85 px-2 py-0.5 text-[0.55rem] font-bold uppercase tracking-[0.12em] text-navy/70 backdrop-blur-sm">
                    Reference image
                  </span>
                )}
              </button>
            </Reveal>
          ))}
        </ul>

        {withFilters && list.length === 0 && (
          <p className="mt-10 border border-dashed border-navy/20 p-10 text-center text-sm text-navy/50">
            No photographs in this category yet — get in touch and we can share relevant examples from
            recent jobs.
          </p>
        )}

        {withFilters && (
          <p className="mt-8 text-[0.7rem] leading-relaxed text-navy/40">
            Photographs marked “Reference image” are licensed stock images used temporarily while
            additional job photography is supplied. They are not presented as R.S.M. Roofing projects.
          </p>
        )}
      </div>

      <Lightbox items={lightboxItems} index={lightbox} onClose={() => setLightbox(null)} onNavigate={setLightbox} />
    </section>
  );
}
