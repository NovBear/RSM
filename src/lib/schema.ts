import { site } from "../data/site";
import { SITE_URL } from "./seo";

/**
 * Structured data.
 *
 * Only verified facts are described: name, address, phone, email, opening
 * hours, service area and the services the business offers. There is
 * deliberately NO aggregateRating or review markup — the reviews live on
 * Google / Checkatrade and are reproduced as attributed quotes only.
 */

export const roofingContractorSchema = {
  "@context": "https://schema.org",
  "@type": "RoofingContractor",
  "@id": `${SITE_URL}/#organization`,
  name: site.fullName,
  alternateName: "RSM Roofing Bristol",
  url: SITE_URL,
  logo: `${SITE_URL}/brand/rsm-logo.png`,
  image: `${SITE_URL}/images/og-cover-1200.jpg`,
  description:
    "R.S.M. Roofing Bristol is a professional roofing contractor covering Bristol and the BS postcode area — roof repairs, roof replacement, flat roofing, roofline, leadwork, chimneys and Velux installations.",
  telephone: "+447568911656",
  email: site.email,
  priceRange: "££",
  currenciesAccepted: "GBP",
  paymentAccepted: "Cash, Credit Card, Debit Card",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: `${site.address.locality}, ${site.address.city}`,
    addressRegion: "Bristol",
    postalCode: site.address.postcode,
    addressCountry: "GB",
  },

  openingHoursSpecification: site.openingHoursSpec,
  areaServed: [
    { "@type": "City", name: "Bristol" },
    { "@type": "AdministrativeArea", name: "North Somerset" },
    { "@type": "AdministrativeArea", name: "South Gloucestershire" },
  ],

  sameAs: [
    site.googleListing.href,
    "https://www.checkatrade.com/trades/RSMRoofingBristol",
    "https://www.yell.com/biz/r-s-m-roofing-bristol-bristol-10072092/",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Roofing services in Bristol",
    itemListElement: [
      "Roof replacement",
      "Roof repairs",
      "Re-felting and battens",
      "Flat roofing",
      "Rubber, felt and GRP roofing",
      "Fascias, soffits and gutters",
      "Specialist leadwork",
      "Chimney repairs",
      "Roof tiling and slating",
      "Velux windows and skylights",
      "Storm damage repairs",
      "Rendering and repointing",
    ].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: site.fullName,
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-GB",
};

export const serviceSchema = (args: { name: string; description: string; path: string; image: string }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: args.name,
  description: args.description,
  serviceType: args.name,
  url: `${SITE_URL}${args.path}`,
  image: `${SITE_URL}${args.image}`,
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: { "@type": "City", name: "Bristol" },
});

export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});
