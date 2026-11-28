import type { ReactNode } from "react";

interface ImgProps {
  /** Base path without width/extension, e.g. "/images/hero" */
  base: string;
  widths: number[];
  alt: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  eager?: boolean;
  /** Fallback background colour while the image decodes. */
  tone?: string;
  wrapperClassName?: string;
}

/**
 * Responsive <picture> with WebP + JPEG sources. Only the above-the-fold hero
 * opts into eager loading; everything else is lazy by default.
 */
export function Img({
  base,
  widths,
  alt,
  className = "",
  imgClassName = "",
  sizes = "100vw",
  eager = false,
  tone = "#1d2e3d",
  wrapperClassName = "",
}: ImgProps) {
  const webp = widths.map((w) => `${base}-${w}.webp ${w}w`).join(", ");
  const jpg = widths.map((w) => `${base}-${w}.jpg ${w}w`).join(", ");
  return (
    <div className={`relative w-full overflow-hidden ${wrapperClassName} ${className}`} style={{ backgroundColor: tone }}>
      <picture>
        <source type="image/webp" srcSet={webp} sizes={sizes} />
        <source type="image/jpeg" srcSet={jpg} sizes={sizes} />
        <img
          src={`${base}-${widths[0]}.jpg`}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding={eager ? "sync" : "async"}
          {...(eager ? { fetchPriority: "high" as const } : {})}
          className={`block h-full w-full max-w-full object-cover ${imgClassName}`}
          width={widths[widths.length - 1]}
          height={Math.round(widths[widths.length - 1] * 0.66)}
        />
      </picture>
    </div>
  );
}

export function Reveal({
  children,
  delay = 0,
  variant = "rise",
  as: As = "div",
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  variant?: "rise" | "mask";
  as?: "div" | "li" | "section" | "article" | "span";
  className?: string;
}) {
  return (
    <As
      data-reveal={variant}
      style={{ ["--reveal-delay" as string]: `${delay}ms` }}
      className={className}
    >
      {children}
    </As>
  );
}
