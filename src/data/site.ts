/**
 * Verified business information.
 *
 * Every value below comes from R.S.M. Roofing's own published material
 * (rsmroofingbristol.com) or was supplied by the business. Nothing here is
 * invented — if a claim could not be verified it is not in this file.
 */

export const site = {
  name: "R.S.M. Roofing",
  fullName: "R.S.M. Roofing Bristol",
  legalLine: "R.S.M. Roofing Bristol",
  tagline: "Quality Roofing. Built on Trust.",
  shortIntro:
    "Professional roofing services across Bristol and the BS postcode area — roof repairs, replacements, flat roofing and specialist work, delivered by an experienced local team.",
  ownerFirstName: "Rob",

  phoneDisplay: "07568 911 656",
  phoneHref: "tel:+447568911656",
  whatsappHref: "https://wa.me/447568911656",
  email: "rsmroofingbristol@outlook.com",
  emailHref: "mailto:rsmroofingbristol@outlook.com",

  address: {
    street: "Harding Road",
    locality: "Stoke Gifford",
    city: "Bristol",
    postcode: "BS34 8AP",
    country: "United Kingdom",
  },
  addressLines: ["Harding Road", "Stoke Gifford", "Bristol", "BS34 8AP"],

  hours: [
    { days: "Monday – Friday", time: "8:00am – 6:00pm" },
    { days: "Saturday", time: "9:00am – 1:00pm" },
    { days: "Sunday & public holidays", time: "Closed" },
  ],

  /** ⚠️ These hours come from the original website. The Google listing currently
   *  shows 24 hours Mon–Fri and 9am–5pm Saturday — confirm with the business and
   *  update both places so the site and the listing agree. */
  hoursConflictNote:
    "Hours shown here are taken from R.S.M. Roofing's own website. The Google Business listing currently shows different hours — confirm with the business before publishing.",

  /** Opening hours in schema.org format (Mo-Fr 08:00-18:00, Sa 09:00-13:00) */
  openingHoursSpec: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "13:00",
    },
  ],

  /**
   * ⚠️ UNRESOLVED — do not treat as verified.
   *
   * The Google Business listing's own pin sits near Montpellier / Cheltenham
   * Road in central Bristol (51.468489, -2.5907175), but the address published
   * on the business's website — and used throughout this site — is Harding
   * Road, Stoke Gifford, BS34 8AP, roughly four miles north of that pin.
   *
   * One of the two is out of date. Until the owner confirms which, the site
   * keeps the published postal address (it is what appears on invoices and in
   * Companies House records) and these coordinates are left out of structured
   * data, because a geo pin that disagrees with the postal address is worse
   * than none at all. See `hoursConflictNote` for the same treatment of hours.
   */
  geo: { lat: 51.468489, lng: -2.5907175 },

  /**
   * Verifiable company registration details (Companies House). These are the
   * strongest trust signals on the site because anyone can check them
   * independently, so they are published alongside the Google listing.
   */
  company: {
    legalName: "R.S.M. Roofing Ltd",
    number: "06389004",
    incorporated: "3 October 2007",
    href: "https://find-and-update.company-information.service.gov.uk/company/06389004",
  },

  /**
   * The verified Google Business listing for R.S.M. Roofing Bristol
   * (name in Maps: "R.S.M Roofing Bristol", 4.9 from 108 reviews).
   * The canonical Maps URL is built from the listing's place id pair.
   */
  googleListing: {
    name: "R.S.M Roofing Bristol",
    /** Canonical Maps URL for the listing (verified: renders the real business card). */
    href: "https://www.google.com/maps?cid=83982189051688036",
    cid: "83982189051688036",
    /** The short link supplied by the business. */
    shortHref: "https://maps.app.goo.gl/Nqi2hxXd34m1n2gq7",
    /** Embeddable map of the same listing — shows the business card, rating and count. */
    embedHref: "https://maps.google.com/maps?cid=83982189051688036&z=16&output=embed",
    rating: "4.9",
    reviewCount: 108,
  },

  serviceAreaSummary:
    "Bristol and the surrounding BS postcode area, including north Somerset and South Gloucestershire.",
} as const;

/** Areas the business states it covers, grouped as published on their site. */
export const serviceAreas = {
  bristol: {
    title: "Bristol & the BS postcodes",
    body: "The BS postcode area covering central Bristol and its suburbs — from the city centre out to the surrounding neighbourhoods.",
    places: [
      "Bristol city centre (BS1)",
      "Redcliffe & St Paul's (BS1–BS2)",
      "Kingsdown & St Agnes (BS2)",
      "Clifton & Redland",
      "Bedminster & Southville",
      "Horfield & Bishopston",
    ],
  },
  southGlos: {
    title: "South Gloucestershire",
    body: "The Greater Bristol areas that sit in South Gloucestershire, including the business's home base in Stoke Gifford.",
    places: ["Stoke Gifford (BS34)", "Filton (BS34)", "Bradley Stoke (BS32)", "Patchway (BS10)"],
  },
  northSomerset: {
    title: "North Somerset & beyond",
    body: "A wider operating area stretching west and south of the city into North Somerset.",
    places: [
      "Clevedon (BS21)",
      "Weston-super-Mare (BS22–BS24)",
      "Winscombe (BS25)",
      "Axbridge (BS26)",
      "Cheddar (BS27)",
      "Wedmore (BS28)",
      "Banwell (BS29)",
    ],
  },
} as const;

/** Third-party review platforms the business is listed on. */
export const reviewPlatforms = [
  {
    name: "Checkatrade",
    href: "https://www.checkatrade.com/trades/RSMRoofingBristol",
    scoreLabel: "9.94",
    scoreScale: "/ 10",
    countLabel: "42 reviews",
    note: "Score and review count as displayed on Checkatrade — tap through for the live figure.",
    badge: "/brand/badge-checkatrade.png",
  },
  {
    name: "Google",
    href: site.googleListing.href,
    scoreLabel: "4.9",
    scoreScale: "/ 5",
    countLabel: "108 reviews",
    note: "Rating and review count taken from the Google Business listing — tap through for the live figure.",
    /*
     * Only the Google "G" mark is used here, not the old badge screenshot:
     * that badge is frozen at "5.0 · 22 reviews" while the live listing shows
     * 4.9 from 108, so showing it next to the verified figure contradicted
     * itself. The numbers on this card come from the listing instead.
     */
    badge: "/brand/google-g.png",
  },
  {
    name: "Yell",
    href: "https://www.yell.com/biz/r-s-m-roofing-bristol-bristol-10072092/",
    scoreLabel: "5.0",
    scoreScale: "/ 5",
    countLabel: "13 ratings",
    note: "Rating as displayed on Yell — tap through for the live figure.",
    badge: "/brand/badge-yell.png",
  },
] as const;

/** Manufacturer brands shown on the original site. */
export const manufacturers = [
  { name: "VELUX", logo: "/brand/velux.png", w: 406, h: 141 },
  { name: "Roofshield", logo: "/brand/roofshield.png", w: 565, h: 128 },
  { name: "Redland", logo: "/brand/redland.png", w: 295, h: 140 },
  { name: "Paslode", logo: "/brand/paslode.png", w: 452, h: 141 },
  { name: "Marley", logo: "/brand/marley.png", w: 505, h: 140 },
] as const;
