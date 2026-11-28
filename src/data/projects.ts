/**
 * Project / gallery content.
 *
 * The genuine R.S.M. Roofing photographs used here are the company's own
 * published job images. Where a category has no company photograph, the tile
 * is labelled as a stock reference image (CC0) rather than presented as an
 * R.S.M. project — see `credit` on each item.
 */

export type ProjectCategory =
  | "Roof replacement"
  | "Flat roofing"
  | "Roof repairs"
  | "Roofline & guttering"
  | "Leadwork & chimneys";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  image: string;
  imageWidths: { sm: string; lg: string };
  alt: string;
  aspect: string;
  /** widths actually exported for this image */
  availableWidths?: number[];
  /** genuine = an R.S.M. Roofing job photo. stock = temporary reference photo. */
  credit: "genuine" | "stock";
  stockNote?: string;
  before?: string;
  after?: string;
  beforeAlt?: string;
  afterAlt?: string;
}

export const projectCategories: ProjectCategory[] = [
  "Roof replacement",
  "Flat roofing",
  "Roof repairs",
  "Roofline & guttering",
  "Leadwork & chimneys",
];

export const projects: Project[] = [
  {
    id: "full-reroof-tile",
    title: "Full re-roof with new Velux",
    category: "Roof replacement",
    description:
      "Strip and re-cover of a pitched roof with new underlay, treated battens, dry-fix ridge and re-laid clay tiles around an existing Velux window.",
    image: "/images/project-rereoof-wide-1500.webp",
    imageWidths: {
      sm: "/images/project-rereoof-wide-900.webp",
      lg: "/images/project-rereoof-wide-1500.webp",
    },
    alt: "Completed re-roof by R.S.M. Roofing with clay tiles, dry-fix ridge and a Velux roof window",
    aspect: "aspect-[3/2]",
    credit: "genuine",
    before: "/images/project-reroof-before-1200.webp",
    beforeAlt:
      "The same roof before work started, with the old tiles stripped back to perished felt and bare battens",
    after: "/images/project-reroof-after-1200.webp",
    afterAlt: "The same roof after completion, fully re-tiled with a refinished Velux surround",
  },
  {
    id: "reroof-in-progress",
    title: "Re-roof in progress, Bristol",
    category: "Roof replacement",
    description:
      "Full scaffold, old covering removed, deck prepared and new Roofshield membrane laid across a complex roof with dormers and a stone elevation.",
    image: "/images/project-reroof-progress-1500.webp",
    imageWidths: {
      sm: "/images/project-reroof-progress-900.webp",
      lg: "/images/project-reroof-progress-1500.webp",
    },
    alt: "R.S.M. Roofing operative working on a newly felted and battened roof with scaffolding in place",
    aspect: "aspect-[3/2]",
    credit: "genuine",
  },
  {
    id: "felt-and-battens",
    title: "New underlay and batten detail",
    category: "Roof replacement",
    description:
      "Breather membrane and fresh pressure-treated battens set out to gauge, with the valley and Velux openings detailed before re-covering.",
    image: "/images/project-reroof-during-1200.webp",
    imageWidths: {
      sm: "/images/project-reroof-during-700.webp",
      lg: "/images/project-reroof-during-1200.webp",
    },
    availableWidths: [700, 1200],
    alt: "Roofshield breather membrane with red treated battens at correct gauge before re-tiling",
    aspect: "aspect-[4/3]",
    credit: "genuine",
  },
  {
    id: "flat-roof-bristol",
    title: "Flat roof replacement, Bristol terraces",
    category: "Flat roofing",
    description:
      "New flat roof covering laid over a prepared deck on a Victorian terrace, with scaffolding over the neighbouring roofline.",
    image: "/images/project-flat-roof-1400.webp",
    imageWidths: {
      sm: "/images/project-flat-roof-900.webp",
      lg: "/images/project-flat-roof-1400.webp",
    },
    alt: "New flat roof installed by R.S.M. Roofing on a Bristol property with terraces behind",
    aspect: "aspect-[3/2]",
    credit: "genuine",
  },
  {
    id: "lead-valley",
    title: "Lead valley & flashing",
    category: "Leadwork & chimneys",
    description:
      "Code 4 lead dressed through a roof valley and terminating neatly against a stone parapet wall and chimney breast.",
    image: "/images/project-leadwork-1100.webp",
    imageWidths: {
      sm: "/images/project-leadwork-700.webp",
      lg: "/images/project-leadwork-1100.webp",
    },
    alt: "New lead valley and flashing dressed against a brick chimney and stone parapet by R.S.M. Roofing",
    aspect: "aspect-[4/3]",
    credit: "genuine",
  },
  {
    id: "roof-repair-stock",
    title: "Roof repair works",
    category: "Roof repairs",
    description:
      "Slipped tiles, failed mortar and storm-damaged coverings repaired across the BS postcode area.",
    image: "/images/service-roof-repairs-1100.webp",
    imageWidths: {
      sm: "/images/service-roof-repairs-700.webp",
      lg: "/images/service-roof-repairs-1100.webp",
    },
    alt: "Roofers working on a pitched tiled roof during a repair",
    aspect: "aspect-[4/3]",
    credit: "stock",
    stockNote: "Reference image (CC0) — an R.S.M. project photograph will replace this.",
  },
  {
    id: "roofline-stock",
    title: "Guttering & roofline",
    category: "Roofline & guttering",
    description:
      "uPVC fascia, soffit, bargeboard, gutter and downpipe replacement to protect the roofline and loft space.",
    image: "/images/service-roofline-1100.webp",
    imageWidths: {
      sm: "/images/service-roofline-700.webp",
      lg: "/images/service-roofline-1100.webp",
    },
    alt: "Gutter and fascia running along the eaves of a tiled roof",
    aspect: "aspect-[4/3]",
    credit: "stock",
    stockNote: "Reference image (CC0) — an R.S.M. project photograph will replace this.",
  },
  {
    id: "chimney-stock",
    title: "Chimney & flashing repairs",
    category: "Leadwork & chimneys",
    description:
      "Repointing, rebuilding and re-flashing chimney stacks so the junction between stack and roof stays watertight.",
    image: "/images/service-chimney-1100.webp",
    imageWidths: {
      sm: "/images/service-chimney-700.webp",
      lg: "/images/service-chimney-1100.webp",
    },
    alt: "Chimney stack above a tiled roof, the junction most vulnerable to water ingress",
    aspect: "aspect-[4/3]",
    credit: "stock",
    stockNote: "Reference image (CC0) — an R.S.M. project photograph will replace this.",
  },
];
