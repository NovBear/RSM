/**
 * Genuine customer reviews.
 *
 * Every review below is reproduced as published by R.S.M. Roofing on
 * rsmroofingbristol.com (Google and Checkatrade testimonials) or on the
 * original Checkatrade listing. Dates and names are exactly as displayed.
 * Do not add, edit or approximate reviews.
 *
 * HARD RULE — no review may be written, paraphrased, "tidied" or reconstructed
 * from memory. If the exact published wording is not available, the review is
 * left out. Google's review text cannot be read without signing in, so reviews
 * that only exist on the Google listing are NOT reproduced here; the Reviews
 * page links to the listing instead and quotes only its aggregate score.
 */

export type ReviewSource = "Google" | "Checkatrade";

export interface Review {
  name: string;
  date: string;
  source: ReviewSource;
  text: string;
  /** Review text mentions a specific service — used for the service chips. */
  topic?: string;
}

export const reviews: Review[] = [
  {
    name: "Sian Deidun",
    date: "November 2026",
    source: "Google",
    topic: "Roof repairs",
    text: "Had previously been let down by a different company and RSM roofing came over, gave me a quote and fixed the problem within a week of asking. Vent tile was installed perfectly, and both workers were a joy. Highly recommend.",
  },
  {
    name: "Tommy Sadler",
    date: "February 2026",
    source: "Google",
    topic: "Roof repairs",
    text: "Rob's communication was great throughout the job, and he went above and beyond to repair our roof which was full of surprises! They did a great job and I'd recommend them to anyone.",
  },
  {
    name: "Alex Fry",
    date: "August 2026",
    source: "Google",
    topic: "Roof repairs",
    text: "Rob has been fantastic at dealing with a slipped tile on my roof. Great communication throughout, offers experienced knowledgeable advice and is reliable.",
  },
  {
    name: "James Pope",
    date: "July 2026",
    source: "Google",
    topic: "Roof repairs",
    text: "Great guy and great service. Very responsive and did the job to a high standard at a very reasonable price. Highly recommended.",
  },
  {
    name: "Olivia Dimeck",
    date: "August 2026",
    source: "Google",
    topic: "Roof repairs",
    text: "Robert and his team did an excellent job fixing my roof. From the first message, he was friendly, professional, and quick to respond. The work was carried out efficiently, and everything was completed to a high standard. I wouldn't hesitate to recommend Robert and his team to anyone looking for a trustworthy roofer. Thanks again for a fantastic job!",
  },
  {
    name: "Paul Turner",
    date: "November 2024",
    source: "Google",
    topic: "Re-tiling & leadwork",
    text: "Very pleased with the re-tiling and leadwork to the bay roof of my property. The result is neat, was reasonably priced and Robert and his team worked hard to complete the work in just over a day. Happy to recommend.",
  },
  {
    name: "Graham",
    date: "Published on R.S.M. Roofing's website",
    source: "Checkatrade",
    topic: "Re-felting, battens & GRP roof",
    text: "Excellent job by Robert and his team to renovate our roofs with new felt, battens, flashings etc. and to lay a new fibreglass flat roof. Kept us informed about progress throughout, with photos, and did a sterling job clearing everything up at the end. Very grateful for such a high quality service, at an affordable price and with minimum disturbance. Highly recommended.",
  },
  {
    name: "Ryan",
    date: "Published on R.S.M. Roofing's website",
    source: "Checkatrade",
    topic: "General roofing",
    text: "Thanks Rob and his team, he explained everything to me very clearly, really well mannered gentleman. Very well done, will definitely be using again.",
  },
  {
    name: "William",
    date: "Published on R.S.M. Roofing's website",
    source: "Checkatrade",
    topic: "Roof repairs",
    text: "Rob responded quickly to my call, gave a written quote the next day, completed the job within the same week. As I wasn't at the property, he kept me updated throughout and sent pictures at each stage of the job. He was pleasant, responsive and accomplished, and while he was on site, we agreed to deal with a few other roof issues for a small additional sum. I would definitely use Rob again if needed. Thank you.",
  },
];

/** Homepage / reviews page subsets. */
export const featuredReviews = reviews.slice(0, 6);

/** Verified links to the original review platforms. */
export const reviewSourceLinks: Record<ReviewSource, string> = {
  Google: "https://www.google.com/maps?cid=83982189051688036",
  Checkatrade: "https://www.checkatrade.com/trades/RSMRoofingBristol",
};
