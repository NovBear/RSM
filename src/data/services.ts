/**
 * Service content.
 *
 * Descriptions are rewritten from R.S.M. Roofing's own published service pages
 * so the information stays accurate to what the business actually offers.
 * `hasPage: true` means a dedicated detail page exists at /services/<slug>.
 */

export type ServiceFAQ = { q: string; a: string };

export interface Service {
  slug: string;
  title: string;
  shortTitle?: string;
  tagline: string;
  summary: string;
  image: string;
  imageAlt: string;
  bullets: string[];
  body?: { heading: string; paragraphs: string[]; list?: string[] }[];
  faqs?: ServiceFAQ[];
  hasPage: boolean;
  icon:
    | "home"
    | "wrench"
    | "layers"
    | "square"
    | "droplets"
    | "wind"
    | "hammer"
    | "flame"
    | "grid"
    | "sun"
    | "cloud-lightning"
    | "paint";
}

export const services: Service[] = [
  {
    slug: "roof-replacement",
    title: "Roof Replacement",
    tagline: "New roofs, stripped back and rebuilt properly",
    summary:
      "Full re-roofs for pitched roofs — strip, inspect, re-felt, re-batten and re-cover with tiles or slates chosen to suit your property.",
    image: "/images/service-roof-replacement-1100.webp",
    imageAlt: "Newly tiled pitched roof with a Velux roof window, completed by R.S.M. Roofing in Bristol",
    bullets: [
      "Full strip and rebuild of pitched roofs",
      "New underlay, battens and dry-fix ridge systems",
      "Tile and slate coverings matched to your home",
      "Scaffolding, waste removal and tidy handover",
    ],
    body: [
      {
        heading: "When a full re-roof is the right call",
        paragraphs: [
          "A complete roof replacement is rarely the first answer — but when the underlay has perished, battens have rotted or the structure has started to sag, patching only buys time. We will survey the roof honestly and tell you whether a repair will genuinely solve the problem or whether the covering has reached the end of its working life.",
          "Checkatrade puts the average UK cost of a roof replacement at around £5,500, rising to as much as £18,000 for a complex hip roof. A new roof brings better weatherproofing and insulation, a significant improvement in appearance and added value to the property.",
        ],
      },
      {
        heading: "How we work",
        paragraphs: [
          "We strip the existing covering back to the rafters, check the timber for rot or movement, and rebuild from the deck up. That means new breather membrane, new treated battens, properly detailed valleys, flashings and ridge, then your chosen tiles or slates laid to line and gauge.",
          "The site is protected and scaffolded as needed, the team keeps you updated with photographs as the job progresses, and everything is cleared on completion.",
        ],
        list: [
          "Strip old tiles or slates and inspect the roof structure",
          "Replace damaged timbers, felt and battens as required",
          "Install new underlay, battens and dry-fix ridge and hip systems",
          "Re-cover in tile or slate, with flashings and leadwork detailed to last",
          "Full clean-down and a walk-round handover with you",
        ],
      },
    ],
    faqs: [
      {
        q: "How long does a roof replacement take?",
        a: "Most domestic roofs take between a few days and around a fortnight depending on size, pitch, access and weather. We give you a realistic programme with your quotation and keep you informed as the work progresses.",
      },
      {
        q: "Do I need scaffolding?",
        a: "For a full re-roof, yes — safe access is essential. We arrange and manage the scaffolding as part of the job so you do not have to organise it separately.",
      },
      {
        q: "Will you clear away the old roof?",
        a: "Yes. Waste removal and a full clean-down of the site are part of the quotation, and we walk the job through with you before we leave.",
      },
    ],
    hasPage: true,
    icon: "home",
  },
  {
    slug: "roof-repairs",
    title: "Roof Repairs",
    tagline: "Slipped tiles, leaks and storm damage put right",
    summary:
      "Fast, tidy repairs for leaks, slipped or missing tiles and slates, damaged flashing and failing mortar — with an honest view on what actually needs doing.",
    image: "/images/service-roof-repairs-1100.webp",
    imageAlt: "Roofer replacing damaged tiles on a pitched roof",
    bullets: [
      "Leak detection and water ingress repairs",
      "Slipped, cracked and missing tiles or slates",
      "Ridge, hip and valley repairs",
      "Emergency storm damage call-outs",
    ],
    body: [
      {
        heading: "Find the fault first, then fix it",
        paragraphs: [
          "Water rarely enters where the damp patch appears. Before quoting we inspect the roof properly — tiles, ridges, valleys, flashings, gutters and the loft space — so the repair addresses the cause rather than the symptom.",
          "We will always tell you if a repair is the sensible option. Full roof replacement is rarely necessary if a roof is kept in good repair and maintained, and a few well-judged repairs are usually the most cost-effective route.",
        ],
      },
      {
        heading: "The signs to look out for",
        paragraphs: [
          "A roof rarely fails without warning. These are the symptoms we see most often in Bristol homes:",
        ],
        list: [
          "Leaks or water ingress — even just a stain on a ceiling or an interior wall",
          "Damp, mould or moss growth appearing internally, often down to a defective roof",
          "Missing, loose or broken tiles weakening the roof's water-tightness",
          "Ridge sagging, which can indicate more serious structural movement",
          "Damaged flashing around chimneys, skylights and roof joints",
          "Rotting underlay, or daylight visible in the loft space",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you help if I just have a small leak?",
        a: "Yes. No job is too small — a slipped tile or a small piece of failed flashing is exactly the sort of work we do regularly, and fixing it early is far cheaper than dealing with the resulting damage.",
      },
      {
        q: "Do you offer emergency storm damage repairs?",
        a: "Storm damage repairs are part of our service. Call 07568 911 656 and we will tell you honestly how soon we can be with you.",
      },
      {
        q: "How much does a roof repair cost?",
        a: "It depends on the extent of the damage and access. We give free, no-obligation quotations for repairs and you pay only when the work has been completed.",
      },
    ],
    hasPage: true,
    icon: "wrench",
  },
  {
    slug: "refelting-and-battens",
    title: "Re-felting & Battens",
    tagline: "Breathable underlay and new battens",
    summary:
      "Replace tired felt and perished battens without necessarily replacing the covering — restoring weather-tightness and extending the life of the roof.",
    image: "/images/service-refelting-1100.webp",
    imageAlt: "New Roofshield breather membrane and fresh treated battens fitted across a pitched roof",
    bullets: [
      "Perished underlay replaced with modern breather membrane",
      "Rot-affected battens renewed in treated timber",
      "Correct laps and ventilation maintained",
      "Often done alongside roof repairs or a full re-roof",
    ],
    body: [
      {
        heading: "Why felt and battens matter",
        paragraphs: [
          "The covering is only the first line of defence. The underlay beneath it catches wind-driven rain and lets the roof breathe, while the battens hold every tile or slate at exactly the right gauge. When 30-year-old bitumen felt has perished and battens have softened, the roof leaks even when the tiles look sound.",
          "We strip the covering, replace the felt with a modern low-resistance breather membrane such as Roofshield, renew any battens affected by rot with pressure-treated timber, then re-lay the original or new covering.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you replace the felt without a new roof?",
        a: "Yes — the covering is lifted and re-laid, or a hybrid approach is used depending on the roof's condition. We will explain which method suits your roof during the survey.",
      },
      {
        q: "Does re-felting improve ventilation?",
        a: "Done correctly, it does. Modern breather membranes are designed to manage moisture from below, and we make sure laps, ridge and eaves ventilation are correct when we re-lay.",
      },
    ],
    hasPage: false,
    icon: "layers",
  },
  {
    slug: "flat-roofing",
    title: "Flat Roofing",
    tagline: "Warm & cold, GRP, EPDM and felt",
    summary:
      "Specialist flat roof installation and refurbishment — warm or cold construction, in GRP fibreglass, EPDM rubber or felt, laid with the correct fall.",
    image: "/images/service-flat-roofing-1100.webp",
    imageAlt:
      "Newly installed flat roof on a Bristol property with scaffolding in place above a row of Victorian terraces",
    bullets: [
      "New flat roofs and full refurbishment",
      "Warm (insulated) and cold roof constructions",
      "GRP fibreglass, EPDM rubber and felt systems",
      "Correct falls, firrings and drainage detailing",
    ],
    body: [
      {
        heading: "Flat roofing materials",
        paragraphs: [
          "There are three main flat roof coverings we work with in Bristol, and we install all of them:",
        ],
        list: [
          "Traditional roofing felt — cost-effective and reliable, typically lasting around 15 years. Suited to garages, sheds, summerhouses and extensions.",
          "EPDM synthetic rubber — long-lasting, seamless and aesthetically the best of the three. Glued to the decking, its elasticity lets it cover the whole roof structure without joints.",
          "GRP fibreglass — extremely durable and able to withstand temperature extremes. Applied as a liquid resin over an 18mm OSB deck, reinforced with fibreglass matting and finished with a UV-resistant topcoat.",
        ],
      },
      {
        heading: "Built to shed water",
        paragraphs: [
          "No roof should be truly flat. BS 6229 requires a flat roof to be designed with a fall of 10 degrees or less to the horizontal, simply to allow water to run off. For new structures we build in the correct fall using firring strips, over a warm or cold deck in chipboard or plywood.",
          "Modern materials and methods mean the old reputation flat roofs had for leaking no longer applies — provided the work is done by experienced roofers. We can even build a flat roof watertight enough to carry a green or living roof with a layer of soil and planting.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long does a flat roof last?",
        a: "It depends on the material and the installation. An EPDM rubber flat roof could last 50 years or more, while a traditional felt roof generally lasts around 10–15 years before it needs replacing.",
      },
      {
        q: "What is the difference between warm and cold flat roofs?",
        a: "In a warm roof the insulation sits above the deck, keeping the structure warm; in a cold roof the insulation sits between the joists with ventilation above it. We will advise which suits your building and budget.",
      },
      {
        q: "Can you repair rather than replace my flat roof?",
        a: "Often, yes. If the timbers haven't been affected and the covering is damaged rather than degraded, repairs are usually possible. We will assess it and give you an honest recommendation.",
      },
    ],
    hasPage: true,
    icon: "square",
  },
  {
    slug: "rubber-felt-grp-roofing",
    title: "Rubber, Felt & GRP Roofing",
    tagline: "The right membrane for the job",
    summary:
      "Choosing between EPDM rubber, traditional felt and GRP fibreglass — installed to specification with the correct deck, trims and falls.",
    image: "/images/service-flat-membrane-1100.webp",
    imageAlt: "Close-up of a weathered flat roof membrane showing the surface detail of an aging covering",
    bullets: [
      "EPDM rubber for a seamless, long-life finish",
      "GRP fibreglass with UV-resistant topcoat",
      "High-performance felt systems for outbuildings",
      "Edge trims, outlets and upstands detailed properly",
    ],
    faqs: [
      {
        q: "Which flat roofing material is best?",
        a: "For longevity and appearance, EPDM rubber or GRP fibreglass are generally the strongest options. Felt remains a good, cost-effective choice for outbuildings. We will recommend based on the structure, use and your budget.",
      },
      {
        q: "Is fibreglass roofing noisy in the rain?",
        a: "A GRP roof laid over a solid deck with insulation behaves much like any other flat roof. Noise is far more to do with the deck and insulation build-up than the topcoat.",
      },
    ],
    hasPage: false,
    icon: "droplets",
  },
  {
    slug: "fascias-soffits-gutters",
    title: "Fascias, Soffits & Gutters",
    tagline: "Protecting the roofline",
    summary:
      "Roofline repairs and replacement in low-maintenance uPVC — fascias, soffits, bargeboards, guttering and downpipes that keep water out and the roof edge sound.",
    image: "/images/service-roofline-1100.webp",
    imageAlt: "Gutter running along the eaves of a tiled roof against a blue sky",
    bullets: [
      "uPVC fascia, soffit and bargeboard replacement",
      "Gutter and downpipe repair, replacement and cleaning",
      "Rotting timber and leaking joints put right",
      "Roofline work that protects the loft space",
    ],
    body: [
      {
        heading: "Why the roofline matters",
        paragraphs: [
          "A sound roof is only half the job. The roofline — where the roof meets the top of the building — is made up of fascias, soffits, bargeboards, gutters and downpipes, and together they form the protective barrier at the bottom edge of the roof.",
          "Fascias, soffits and bargeboards stop moisture reaching the loft space, while gutters and downpipes carry rainwater away before it can seep into the fabric of the building. If any of them fail — leaking aluminium gutters, rotting wooden fascias — the roof is at risk. A dilapidated roofline also drags down the kerb appeal of the property.",
        ],
      },
      {
        heading: "Low-maintenance uPVC",
        paragraphs: [
          "When we replace corroded gutters or rotting fascias we generally recommend uPVC roofline components. They do not need painting, will not rot or rust, and stand up to British weather with minimal maintenance — giving you a neat, durable finish that lasts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I know if my fascias need replacing?",
        a: "Flaking paint, soft or spongy timber, visible rot at the ends, water staining on the soffit or gutters pulling away from the roof are all signs. We will check them as part of a free survey and tell you honestly whether repair or replacement is the better value.",
      },
      {
        q: "Can you clear and repair gutters as well as replace them?",
        a: "Yes — we clean, repair and replace guttering and downpipes, and we will advise whether a repair is likely to last or whether replacement is more economical.",
      },
    ],
    hasPage: true,
    icon: "wind",
  },
  {
    slug: "specialist-leadwork",
    title: "Specialist Leadwork",
    tagline: "Traditional lead craftsmanship",
    summary:
      "Code 4 milled lead flashings, valleys, parapets and dormers — traditional leadwork for water-tight roofs, including on listed and heritage buildings.",
    image: "/images/service-leadwork-1100.webp",
    imageAlt: "Newly installed lead valley and flashing detail on a tiled Bristol roof",
    bullets: [
      "Chimney, valley and parapet flashings",
      "Leadwork for dormers, porches and bay roofs",
      "Dressed and welded to NHBC guidance",
      "Suited to heritage and listed properties",
    ],
    body: [
      {
        heading: "A material that lasts centuries",
        paragraphs: [
          "Lead is one of the world's oldest and most durable building materials. Its malleability makes it ideal for covering roof valleys, parapets, porches and dormers, and for forming waterproof flashings — and lead flashings have been known to keep functioning on historic buildings for 500 years.",
          "We are experienced in traditional leadwork, using this sustainable, recyclable material to make roofs watertight across Bristol, particularly on listed and heritage buildings. We apply apron flashing, step flashing and decorative flashing to match the architectural style of the property, following NHBC guidance and taking the proper health and safety precautions for working with lead.",
        ],
      },
      {
        heading: "Where flashing is needed",
        paragraphs: [
          "The join between a chimney stack and the roof surface is one of the most vulnerable points on any roof. The same applies to vents, parapets and skylights. Flashing seals these junctions — and if it is fitted carelessly it leads to leaks and gradual deterioration of the roof timbers.",
          "Alternatives exist, including copper, aluminium and modified bitumen products that mimic lead. As any experienced roofer will tell you, nothing performs quite like lead for durability and strength.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long does lead flashing last?",
        a: "Lead is exceptionally durable and has been known to remain serviceable on historic buildings for centuries. Its lifespan depends on the code of lead used, the detailing and the exposure of the location.",
      },
      {
        q: "Do you work on listed buildings?",
        a: "Yes — leadwork for heritage and listed buildings is part of our specialist remit. We will discuss materials and detailing so the work is appropriate to the property.",
      },
    ],
    hasPage: true,
    icon: "hammer",
  },
  {
    slug: "chimney-repairs",
    title: "Chimney Repairs",
    summary:
      "Chimney stack repairs, repointing, rebuilding and lead flashing — plus coping and parapet repointing to keep masonry weather-tight and stable.",
    tagline: "Stacks, pots, copings and parapets",
    image: "/images/service-chimney-1100.webp",
    imageAlt: "Tall chimney stack rising from a pitched tiled roof against a cloudy sky",
    bullets: [
      "Chimney stack repairs and partial rebuilds",
      "Repointing of stacks, copings and parapets",
      "Broken chimney pots replaced",
      "Lead flashing renewed at the roof junction",
    ],
    body: [
      {
        heading: "Masonry at height takes a beating",
        paragraphs: [
          "Roofs don't stand alone. Chimney stacks, flues and the parapets around them are exposed to everything the weather throws at them, and over time the mortar in these structures deteriorates while bricks and stones work loose.",
          "That leads to water ingress or, worse, an unstable structure. We repoint and rebuild damaged chimneys and stone or brickwork on the roof, and repair or replace broken chimney pots — along with the lead flashing that seals the stack to the roof.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can a damaged chimney cause a leak elsewhere?",
        a: "Absolutely. Water often enters at the chimney flashing and tracks along timbers before appearing well away from the stack. Repointing and flashing repairs are usually the fix.",
      },
      {
        q: "Do you rebuild chimneys or only repoint them?",
        a: "Both. We repoint weathered stacks and carry out rebuilds of damaged sections where necessary, plus coping and parapet repointing.",
      },
    ],
    hasPage: false,
    icon: "flame",
  },
  {
    slug: "roof-tiling-and-slating",
    title: "Roof Tiling & Slating",
    tagline: "Every tile type laid to line and gauge",
    summary:
      "New tiling and slating work, plus repairs and re-covering — plain tiles, interlocking tiles, concrete, clay and natural slate.",
    image: "/images/service-tiling-1100.webp",
    imageAlt: "Close-up of neatly laid clay pantiles on a pitched roof",
    bullets: [
      "Plain, interlocking, concrete, clay and slate",
      "Double-lap and single-lap detailing done correctly",
      "Gauge, line and coursing set out properly",
      "Matching coverings for repairs and extensions",
    ],
    body: [
      {
        heading: "Tiling is a skill, not a shortcut",
        paragraphs: [
          "Tiling a roof is not as easy as it looks. The method depends on the tile: plain tiles have to be double-lapped, while interlocking tiles are quicker to lay provided the preparation and measuring are spot on.",
          "We have the expertise to lay all the many types of roof tile available in the UK, and to match existing coverings on repairs and extensions so the new work blends in.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you match my existing tiles?",
        a: "In most cases, yes. Where an exact match is unavailable we will source the closest available tile and agree the approach with you before work starts.",
      },
      {
        q: "What tiles are best for a Bristol home?",
        a: "Concrete and clay interlocking tiles are the most common coverings on Bristol housing stock, with natural slate on older and period properties. We will recommend what suits your roof structure and the look you want.",
      },
    ],
    hasPage: false,
    icon: "grid",
  },
  {
    slug: "velux-windows-and-skylights",
    title: "Velux Windows & Skylights",
    tagline: "More daylight, fitted properly",
    summary:
      "Velux window and skylight installation, plus sun tunnels and roof lanterns — positioned and fitted to comply with building regulations.",
    image: "/images/service-velux-1100.webp",
    imageAlt: "Velux-style roof window set into a weathered clay tiled roof",
    bullets: [
      "Velux window supply and installation",
      "Skylights, sun tunnels and roof lanterns",
      "Flashing kits fitted to the manufacturer's detail",
      "Advice on positioning and compliance",
    ],
    body: [
      {
        heading: "Natural light, correctly installed",
        paragraphs: [
          "We are installers of Velux windows — Britain's leading roof window brand — and fit them into homes across Bristol. There is a wide range of styles, skylights, sun tunnels and roof lanterns to choose from.",
          "The only real restrictions relate to safety, energy efficiency and fire resistance, along with sensible considerations about size and positioning. We have fitted skylights for many years and know the planning portal regulations, so we can advise on how and where to position yours.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need planning permission for a Velux window?",
        a: "Often not, but it depends on the property, its location and the size of the window. We will talk you through the relevant regulations before any work is booked.",
      },
      {
        q: "Can you fit a skylight into an existing roof?",
        a: "Yes. We install windows into existing roofs, cutting in and flashing correctly so the roof stays watertight.",
      },
    ],
    hasPage: false,
    icon: "sun",
  },
  {
    slug: "storm-damage-repairs",
    title: "Storm Damage Repairs",
    tagline: "Made safe, then made right",
    summary:
      "Emergency repairs after high winds and storms — missing tiles, damaged flashing, leaking roofs and fallen debris addressed quickly.",
    image: "/images/service-storm-1100.webp",
    imageAlt: "Broken roof tiles piled up after storm damage",
    bullets: [
      "Missing and displaced tiles or slates",
      "Storm-damaged flashing, ridges and valleys",
      "Water ingress and leak containment",
      "Full repair specification for insurers",
    ],
    body: [
      {
        heading: "After a storm: check, then call",
        paragraphs: [
          "High winds lift tiles and slates, tear flashing and bring down branches. Even if the roof still looks intact from the ground, water can be getting in. A periodic check of the roof — and a careful look in the loft — will catch problems early.",
          "If you have a roofing emergency such as a leak or storm damage, it is important to act quickly. Call us and we will tell you honestly how soon we can attend, make the roof safe and then arrange the permanent repair.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you provide written quotes for insurance claims?",
        a: "Yes — we can set out the required work in writing so it can be submitted with an insurance claim.",
      },
      {
        q: "Can you make the roof watertight before a permanent repair?",
        a: "Where possible, yes. The priority after storm damage is to stop water getting in, then to carry out a proper permanent repair.",
      },
    ],
    hasPage: false,
    icon: "cloud-lightning",
  },
  {
    slug: "rendering-and-repointing",
    title: "Rendering & Repointing",
    tagline: "Weather-tight masonry",
    summary:
      "External rendering — including Tyrolean render — plus parapet and coping repointing to protect brickwork and stonework at roof level.",
    image: "/images/service-rendering-1100.webp",
    imageAlt: "Close-up of a rendered exterior wall showing the rough texture of the finish",
    bullets: [
      "Traditional and Tyrolean render finishes",
      "Parapet and coping repointing",
      "Cracked and blown render repaired",
      "Masonry protected from driving rain",
    ],
    body: [
      {
        heading: "Finishing the envelope",
        paragraphs: [
          "Render and pointing are what keep weather out of masonry. At roof level, parapets and copings take the worst of it — and once the mortar joint fails, water gets behind the render or into the brickwork and the frost does the rest.",
          "We carry out rendering including Tyrolean finishes, and repoint parapets and copings as part of our roofing and roofline work.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is Tyrolean render?",
        a: "A textured, sprayed cement-based finish with a rough, durable surface. It hides minor imperfections and weathers well, making it popular on exposed elevations.",
      },
      {
        q: "How often should pointing be renewed?",
        a: "There is no fixed interval — it depends on exposure and the original mortar. If joints are crumbling, mortar is dropping out or damp patches appear, it is time to have it looked at.",
      },
    ],
    hasPage: false,
    icon: "paint",
  },
];

/** Services referenced by the primary navigation / footer. */
export const primaryServiceSlugs = [
  "roof-replacement",
  "roof-repairs",
  "flat-roofing",
  "fascias-soffits-gutters",
  "specialist-leadwork",
  "chimney-repairs",
] as const;

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const servicePages = services.filter((s) => s.hasPage);
