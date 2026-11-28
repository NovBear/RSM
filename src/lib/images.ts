/**
 * Image helpers.
 *
 * Every asset in /public/images is exported as both JPEG and WebP at two widths
 * by scripts/build-assets.py, so we can emit a correct <picture> with srcset
 * without shipping a runtime image service.
 */

export interface ImageAsset {
  /** Base path without width or extension, e.g. "/images/hero" */
  base: string;
  widths: number[];
  alt: string;
  /** Tiny inline colour used as the placeholder while loading. */
  tone?: string;
}

export const image = (base: string, widths: number[] = [700, 1100]): Pick<ImageAsset, "base" | "widths"> => ({
  base,
  widths,
});

export const src = (base: string, w: number, ext: "webp" | "jpg" = "webp") => `${base}-${w}.${ext}`;

export const srcSet = (base: string, widths: number[], ext: "webp" | "jpg") =>
  widths.map((w) => `${src(base, w, ext)} ${w}w`).join(", ");

/** Formats a UK phone number for display with non-breaking spaces avoided in copy. */
export const phoneDigits = (v: string) => v.replace(/[^\d]/g, "");
