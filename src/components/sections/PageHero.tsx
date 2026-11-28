import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { Img } from "../ui/Img";

/**
 * Compact page header used by every inner page — photo backdrop, dark overlay,
 * breadcrumb, eyebrow, title and intro.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageBase,
  widths = [900, 1500],
  imageAlt,
  breadcrumb,
  children,
  aspect = "min-h-[46vh] md:min-h-[54vh]",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  image: string;
  imageBase?: string;
  widths?: number[];
  imageAlt: string;
  breadcrumb: { name: string; path: string }[];
  children?: ReactNode;
  aspect?: string;
}) {
  const base = imageBase ?? image.replace(/-(?:\d+)\.(?:jpg|webp)$/, "");
  return (
    <section className={`relative isolate overflow-hidden bg-navy ${aspect}`}>
      <div className="absolute inset-0">
        <Img
          base={base}
          widths={widths}
          alt={imageAlt}
          eager
          tone="#142331"
          wrapperClassName="h-full w-full"
          imgClassName="object-cover opacity-60"
          sizes="100vw"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/40" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/30" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-px bg-white/10" aria-hidden="true" />

      <div className="container-wide relative flex h-full flex-col justify-end pb-12 pt-28 md:pb-16 md:pt-32 lg:pb-20">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-[0.72rem] font-medium text-white/50">
            {breadcrumb.map((b, i) => (
              <li key={b.path} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="size-3 text-white/25" aria-hidden="true" />}
                {i === breadcrumb.length - 1 ? (
                  <span aria-current="page" className="text-white/85">
                    {b.name}
                  </span>
                ) : (
                  <Link to={b.path} className="transition-colors hover:text-white">
                    {b.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>

        {eyebrow && (
          <p className="eyebrow mb-4 text-burnt-light anim-rise">{eyebrow}</p>
        )}
        <h1
          className="max-w-4xl text-[clamp(2rem,5.4vw,4rem)] leading-[1.02] text-white anim-rise"
          style={{ animationDelay: "80ms" }}
        >
          {title}
        </h1>
        {intro && (
          <p
            className="mt-5 max-w-2xl text-[0.95rem] leading-[1.75] text-white/70 md:text-[1.0625rem] anim-rise"
            style={{ animationDelay: "160ms" }}
          >
            {intro}
          </p>
        )}
        {children && (
          <div className="mt-7 anim-rise" style={{ animationDelay: "240ms" }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
