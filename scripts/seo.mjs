#!/usr/bin/env node
/**
 * Build-time SEO + pre-render pass.
 *
 *  1. Renders every route to static HTML with react-dom/server and injects it
 *     into the built index.html (so the markup is crawlable and hydrates).
 *  2. Writes route-specific <title>, description, canonical, Open Graph and
 *     JSON-LD into each page's head.
 *  3. Emits sitemap.xml, robots.txt and 404.html.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const SITE = (process.env.VITE_SITE_URL || "https://rsmroofingbristol.com").replace(/\/$/, "");

const { render } = await import(pathToFileURL(join(root, "dist-ssr/entry-server.js")).href);

/* ------------------------------------------------------------------ routes */

const services = [
  ["roof-repairs", "Roof Repairs", "Fast, tidy roof repairs in Bristol — leaks, slipped tiles, damaged flashing and storm damage. Free quotations, no deposit, guaranteed work."],
  ["roof-replacement", "Roof Replacement", "Full roof replacement in Bristol: strip and re-roof with new underlay, battens, tiles or slates. Free survey and written quote."],
  ["flat-roofing", "Flat Roofing", "Flat roofing in Bristol — GRP fibreglass, EPDM rubber and felt, warm and cold construction. Guaranteed work, no deposit."],
  ["fascias-soffits-gutters", "Fascias, Soffits & Gutters", "uPVC fascia, soffit, gutter and downpipe repair and replacement in Bristol. Protect your roofline, no deposit required."],
  ["specialist-leadwork", "Specialist Leadwork", "Traditional lead flashing, valleys, parapets and heritage leadwork in Bristol, installed to NHBC guidance."],
];

const routes = [
  ["/", "Roofing Bristol | R.S.M. Roofing Bristol — Roof Repairs & Replacements", "Professional roofers in Bristol. Roof repairs, roof replacement, flat roofing, fascias, leadwork and Velux installs across the BS postcode area. No deposit, pay on completion, work guaranteed.", 1.0],
  ["/services", "Roofing Services in Bristol | R.S.M. Roofing Bristol", "Complete roofing services in Bristol: roof replacement, repairs, re-felting, flat roofing in GRP, EPDM and felt, fascias and gutters, leadwork, chimneys, tiling, Velux, storm damage and rendering.", 0.9],
  ...services.map(([slug, title, description]) => [`/services/${slug}`, `${title} Bristol | R.S.M. Roofing Bristol`, description, 0.85]),
  ["/our-work", "Our Work | Roofing Projects in Bristol | R.S.M. Roofing", "Photographs of recent roofing work in Bristol — full re-roofs, flat roof installations, lead valleys, roof repairs and roofline work, with a before-and-after comparison.", 0.8],
  ["/about", "About Us | R.S.M. Roofing Bristol — Local Bristol Roofers", "R.S.M. Roofing is a well-established Bristol roofing company based in Stoke Gifford, BS34, delivering roof repairs, replacements, flat roofing and specialist work.", 0.7],
  ["/reviews", "Reviews | R.S.M. Roofing Bristol Customer Reviews", "Genuine customer reviews of R.S.M. Roofing Bristol, reproduced from Google and Checkatrade with links to the original listings.", 0.7],
  ["/faqs", "Roofing FAQs Bristol | R.S.M. Roofing Bristol", "Answers to common questions about roof repairs, roof replacement, free quotations, deposits and payment, guarantees, service areas, roofing materials and storm damage in Bristol.", 0.7],
  ["/contact", "Contact R.S.M. Roofing Bristol | Call 07568 911 656", "Contact R.S.M. Roofing Bristol — call 07568 911 656, WhatsApp, email rsmroofingbristol@outlook.com or request a free roofing quote online. Harding Road, Stoke Gifford, Bristol BS34 8AP.", 0.8],
  ["/quote", "Request a Free Roofing Quote | R.S.M. Roofing Bristol", "Request a free, no-obligation roofing quote in Bristol. Tell us about the roof, add a photo if you have one, and we will arrange a survey. No deposit, payment on completion.", 0.9],
  ["/privacy", "Privacy & Cookie Policy | R.S.M. Roofing Bristol", "How R.S.M. Roofing Bristol collects, uses and protects personal information submitted through this website, and the cookies this site uses.", 0.3],
  ["/sitemap", "Sitemap | R.S.M. Roofing Bristol", "Every page on the R.S.M. Roofing Bristol website, including all roofing service pages.", 0.2],
];

/* ------------------------------------------------------------- structured data */

const org = {
  "@type": "RoofingContractor",
  "@id": `${SITE}/#organization`,
  name: "R.S.M. Roofing Bristol",
  alternateName: "RSM Roofing Bristol",
  url: SITE,
  logo: `${SITE}/brand/rsm-logo.png`,
  image: `${SITE}/images/og-cover-1200.jpg`,
  description:
    "R.S.M. Roofing Bristol is a professional roofing contractor covering Bristol and the BS postcode area — roof repairs, roof replacement, flat roofing, roofline, leadwork, chimneys and Velux installations.",
  telephone: "+447568911656",
  email: "rsmroofingbristol@outlook.com",
  priceRange: "££",
  currenciesAccepted: "GBP",
  paymentAccepted: "Cash, Credit Card, Debit Card",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Harding Road",
    addressLocality: "Stoke Gifford, Bristol",
    addressRegion: "Bristol",
    postalCode: "BS34 8AP",
    addressCountry: "GB",
  },

  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "18:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "13:00" },
  ],
  areaServed: [
    { "@type": "City", name: "Bristol" },
    { "@type": "AdministrativeArea", name: "North Somerset" },
    { "@type": "AdministrativeArea", name: "South Gloucestershire" },
  ],
  sameAs: [
    "https://www.google.com/maps?cid=83982189051688036",
    "https://www.checkatrade.com/trades/RSMRoofingBristol",
    "https://www.yell.com/biz/r-s-m-roofing-bristol-bristol-10072092/",
  ],
};

/* ------------------------------------------------------------------- head */

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function breadcrumbsFor(path) {
  if (path === "/") return [];
  const parts = path.split("/").filter(Boolean);
  const crumbs = [{ name: "Home", path: "/" }];
  let acc = "";
  const labels = {
    services: "Services",
    "our-work": "Our Work",
    about: "About Us",
    reviews: "Reviews",
    faqs: "FAQs",
    contact: "Contact",
    quote: "Request a Quote",
    privacy: "Privacy & Cookie Policy",
    sitemap: "Sitemap",
    "roof-repairs": "Roof Repairs",
    "roof-replacement": "Roof Replacement",
    "flat-roofing": "Flat Roofing",
    "fascias-soffits-gutters": "Fascias, Soffits & Gutters",
    "specialist-leadwork": "Specialist Leadwork",
  };
  parts.forEach((p) => {
    acc += `/${p}`;
    crumbs.push({ name: labels[p] ?? p, path: acc });
  });
  return crumbs;
}

function headFor([path, title, description]) {
  const url = `${SITE}${path === "/" ? "/" : path}`;
  const jsonLd = [org];
  if (path === "/") {
    jsonLd.push({
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "R.S.M. Roofing Bristol",
      publisher: { "@id": `${SITE}/#organization` },
      inLanguage: "en-GB",
    });
  }
  const crumbs = breadcrumbsFor(path);
  if (crumbs.length) {
    jsonLd.push({
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: `${SITE}${c.path}`,
      })),
    });
  }
  if (path.startsWith("/services/")) {
    jsonLd.push({
      "@type": "Service",
      name: title.replace(" | R.S.M. Roofing Bristol", ""),
      description,
      serviceType: title.replace(" Bristol | R.S.M. Roofing Bristol", ""),
      url,
      provider: { "@id": `${SITE}/#organization` },
      areaServed: { "@type": "City", name: "Bristol" },
    });
  }
  const graph = { "@context": "https://schema.org", "@graph": jsonLd };

  return `    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="${url}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${SITE}/images/og-cover-1200.jpg" />
    <meta property="og:site_name" content="R.S.M. Roofing Bristol" />
    <meta property="og:locale" content="en_GB" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    <meta name="twitter:image" content="${SITE}/images/og-cover-1200.jpg" />
    <script type="application/ld+json">${JSON.stringify(graph)}</script>`;
}

/** Rebuilds the <head> around a single SEO block, keeping the template's static tags. */
function buildDocument(template, seoBlock, bodyHtml) {
  const headMatch = template.match(/<head>([\s\S]*?)<\/head>/);
  let head = headMatch ? headMatch[1] : "";

  // Drop everything route-specific; it is replaced by `seoBlock`.
  head = head
    .replace(/<title>[\s\S]*?<\/title>/g, "")
    .replace(/<meta\s+name="description"[\s\S]*?\/>/g, "")
    .replace(/<meta name="robots"[^>]*>/g, "")
    .replace(/<link rel="canonical"[^>]*>/g, "")
    .replace(/<meta\s+property="og:[\s\S]*?\/>/g, "")
    .replace(/<meta\s+name="twitter:[\s\S]*?\/>/g, "")
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "")
    .replace(/<\/?head>/g, "");

  return `<!doctype html>
<html lang="en-GB">
  <head>${head}${seoBlock}
  </head>
  <body>
    <div id="root">${bodyHtml}</div>
  </body>
</html>`;
}

/* ---------------------------------------------------------------- generate */

const template = await readFile(join(dist, "index.html"), "utf8");

for (const route of routes) {
  const [path] = route;
  let body = "";
  try {
    body = render(path).html;
  } catch (err) {
    console.error(`render failed for ${path}:`, err.message);
  }
  const html = buildDocument(template, headFor(route), body);
  const outDir = path === "/" ? dist : join(dist, path);
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "index.html"), html, "utf8");
  console.log(`prerender ${path} (${(html.length / 1024).toFixed(0)} kB)`);
}

// 404 shell
await writeFile(
  join(dist, "404.html"),
  buildDocument(
    template,
    `    <title>Page not found | R.S.M. Roofing Bristol</title>
    <meta name="robots" content="noindex, follow" />
    <meta name="description" content="The page you were looking for could not be found." />`,
    render("/this-page-does-not-exist").html,
  ),
  "utf8",
);

// sitemap + robots
const today = new Date().toISOString().slice(0, 10);
await writeFile(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    ([path, , , priority]) => `  <url>
    <loc>${SITE}${path === "/" ? "/" : path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${priority >= 0.8 ? "weekly" : "monthly"}</changefreq>
    <priority>${priority.toFixed(1)}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`,
  "utf8",
);

await writeFile(
  join(dist, "robots.txt"),
  `# R.S.M. Roofing Bristol — https://rsmroofingbristol.com
User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`,
  "utf8",
);

console.log("seo: sitemap.xml, robots.txt and 404.html written");
