import { useEffect } from "react";

/**
 * Lightweight document-head management.
 *
 * The same metadata is also baked into each route's static HTML by the custom
 * SSR/prerender script (scripts/ssr-render.mjs) so crawlers and social previews
 * get real titles, descriptions, canonicals and JSON-LD without JavaScript.
 */

export const SITE_URL = (import.meta.env.VITE_SITE_URL || "https://rsmroofingbristol.com").replace(/\/$/, "");

const ensureMeta = (selector: string, create: () => HTMLElement, attrs: Record<string, string>) => {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
  return el;
};

export interface SeoProps {
  title: string;
  description: string;
  path: string;
  image?: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  breadcrumbs?: { name: string; path: string }[];
}

export function useSeo({ title, description, path, image = "/images/og-cover-1200.jpg", noindex, jsonLd, breadcrumbs }: SeoProps) {
  useEffect(() => {
    document.title = title;

    ensureMeta('meta[name="description"]', () => document.createElement("meta"), {
      name: "description",
      content: description,
    });
    ensureMeta('meta[name="robots"]', () => document.createElement("meta"), {
      name: "robots",
      content: noindex ? "noindex, follow" : "index, follow, max-image-preview:large",
    });
    const canonical = ensureMeta('link[rel="canonical"]', () => document.createElement("link"), {
      rel: "canonical",
      href: `${SITE_URL}${path === "/" ? "/" : path}`,
    });
    canonical.setAttribute("href", `${SITE_URL}${path === "/" ? "/" : path}`);

    ensureMeta('meta[property="og:title"]', () => document.createElement("meta"), {
      property: "og:title",
      content: title,
    });
    ensureMeta('meta[property="og:description"]', () => document.createElement("meta"), {
      property: "og:description",
      content: description,
    });
    ensureMeta('meta[property="og:type"]', () => document.createElement("meta"), {
      property: "og:type",
      content: "website",
    });
    ensureMeta('meta[property="og:url"]', () => document.createElement("meta"), {
      property: "og:url",
      content: `${SITE_URL}${path}`,
    });
    ensureMeta('meta[property="og:image"]', () => document.createElement("meta"), {
      property: "og:image",
      content: `${SITE_URL}${image}`,
    });
    ensureMeta('meta[property="og:site_name"]', () => document.createElement("meta"), {
      property: "og:site_name",
      content: "R.S.M. Roofing Bristol",
    });
    ensureMeta('meta[property="og:locale"]', () => document.createElement("meta"), {
      property: "og:locale",
      content: "en_GB",
    });
    ensureMeta('meta[name="twitter:card"]', () => document.createElement("meta"), {
      name: "twitter:card",
      content: "summary_large_image",
    });
    ensureMeta('meta[name="twitter:title"]', () => document.createElement("meta"), {
      name: "twitter:title",
      content: title,
    });
    ensureMeta('meta[name="twitter:description"]', () => document.createElement("meta"), {
      name: "twitter:description",
      content: description,
    });
    ensureMeta('meta[name="twitter:image"]', () => document.createElement("meta"), {
      name: "twitter:image",
      content: `${SITE_URL}${image}`,
    });

    const existing = document.getElementById("page-jsonld");
    if (existing) existing.remove();
    const blocks: Record<string, unknown>[] = [];
    if (jsonLd) blocks.push(...(Array.isArray(jsonLd) ? jsonLd : [jsonLd]));
    if (breadcrumbs?.length) {
      blocks.push({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((b, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: b.name,
          item: `${SITE_URL}${b.path}`,
        })),
      });
    }
    if (blocks.length) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = "page-jsonld";
      script.textContent = JSON.stringify(blocks.length === 1 ? blocks[0] : blocks);
      document.head.appendChild(script);
    }
  }, [title, description, path, image, noindex, jsonLd, breadcrumbs]);
}
