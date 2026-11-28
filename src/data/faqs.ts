/**
 * FAQs.
 *
 * Answers are limited to what R.S.M. Roofing has confirmed publicly
 * (opening hours, no deposit / pay-on-completion, guarantee terms, insurance,
 * accepted payment methods, service area and materials). Anything that varies
 * per job is explicitly signposted as needing confirmation.
 */

export interface FAQ {
  q: string;
  a: string;
  category: "Repairs" | "Replacement" | "Quotes & payment" | "Guarantees" | "Service area" | "Materials" | "Storm damage";
}

export const faqs: FAQ[] = [
  {
    category: "Repairs",
    q: "How do I know if my roof needs repairing?",
    a: "The usual warning signs are a leak or water stain on a ceiling or interior wall, damp or moss growth inside, missing or slipped tiles, sagging along the ridge, damaged flashing around a chimney or skylight, and daylight visible in the loft. If you notice any of these, it is worth having the roof looked at before the damage spreads.",
  },
  {
    category: "Repairs",
    q: "Do you take on small jobs?",
    a: "Yes. A slipped tile or a small failed flashing is exactly the kind of work we do regularly. Addressing a minor fault early is far cheaper than repairing the damage it causes if it is left.",
  },
  {
    category: "Repairs",
    q: "Can you repair a roof rather than replace it?",
    a: "In most cases we will look at a repair first. Full roof replacement is rarely necessary if a roof is kept in good repair and properly maintained. We survey the roof and give you an honest assessment of its condition before recommending anything.",
  },
  {
    category: "Repairs",
    q: "What causes a roof to start leaking?",
    a: "Common causes include cracked or displaced tiles, perished underlay, failed mortar along ridges and hips, blocked or leaking gutters, and cracked flashing where the roof meets a chimney or wall. The source is not always where the damp appears, which is why a proper inspection matters.",
  },
  {
    category: "Replacement",
    q: "When is a full roof replacement necessary?",
    a: "Usually when the underlay or battens have reached the end of their life, when there is structural movement or sagging, or when the covering is beyond economic repair. A new roof also improves insulation and energy efficiency, transforms the appearance of the property and adds value.",
  },
  {
    category: "Replacement",
    q: "How long does a replacement roof take?",
    a: "Most domestic roofs take from a few days to around a fortnight, depending on size, pitch, access and weather. We will set out a realistic programme with your quotation and keep you updated as the work progresses.",
  },
  {
    category: "Replacement",
    q: "Do you remove the old roof and clear up?",
    a: "Yes. Stripping the old covering, removing the waste and a full clean-down are part of the job. We walk the finished work through with you before we leave.",
  },
  {
    category: "Quotes & payment",
    q: "Are quotations free?",
    a: "Yes. We provide free, no-obligation estimates for roof repairs and roof replacement enquiries. Get in touch with a description of the problem and we will arrange to take a look.",
  },
  {
    category: "Quotes & payment",
    q: "Do I need to pay a deposit?",
    a: "No. R.S.M. Roofing does not ask for a deposit — payment is made on completion of the work.",
  },
  {
    category: "Quotes & payment",
    q: "How can I pay?",
    a: "Payment is due on completion. Cash, credit card and debit card are accepted. If you are planning a larger project, talk to us about the arrangements before work starts.",
  },
  {
    category: "Quotes & payment",
    q: "How do I get a quote?",
    a: "Call 07568 911 656, message the WhatsApp number, email rsmroofingbristol@outlook.com or use the quote form on this site. Tell us what the problem is and where you are, and we will come out to assess the work and quote for it.",
  },
  {
    category: "Guarantees",
    q: "Is your roofing work guaranteed?",
    a: "Yes — all roofing work is guaranteed, and guarantees are advertised for up to 15 years. The exact term depends on the type and extent of work carried out (for example, a small repair and a full GRP flat roof are not guaranteed for the same period). The applicable guarantee is confirmed in writing with your quotation, so please ask if you want it set out before you commit.",
  },
  {
    category: "Guarantees",
    q: "Does every job get a 15-year guarantee?",
    a: "Not automatically. Guarantees of up to 15 years are advertised, but the term offered depends on the work undertaken, the materials used and the existing condition of the roof. We will confirm the guarantee that applies to your job in writing.",
  },
  {
    category: "Guarantees",
    q: "Are you insured?",
    a: "Ask us and we will send our insurance details for the work you are having done — we are happy to provide confirmation in writing for your records.",
  },
  {
    category: "Service area",
    q: "Which areas do you cover?",
    a: "Bristol and the BS postcode area — every BS district the business covers — plus North Somerset (including Clevedon BS21, Weston-super-Mare BS22–BS24, Winscombe BS25, Axbridge BS26, Cheddar BS27, Wedmore BS28 and Banwell BS29) and the South Gloucestershire parts of Greater Bristol such as Patchway BS10, Bradley Stoke BS32 and Filton / Stoke Gifford BS34.",
  },
  {
    category: "Service area",
    q: "Do you work outside Bristol?",
    a: "Our operating area stretches across North Somerset and into South Gloucestershire. If you are unsure whether we cover your postcode, call 07568 911 656 and we will tell you straight away.",
  },
  {
    category: "Service area",
    q: "What are your opening hours?",
    a: "Monday to Friday 8:00am – 6:00pm and Saturday 9:00am – 1:00pm. We are closed on Sundays and public holidays. If you call outside these hours, leave a voicemail and we will get back to you.",
  },
  {
    category: "Materials",
    q: "What roofing materials do you work with?",
    a: "Concrete and clay tiles, natural slate, Code 4 milled lead for flashing and valleys, GRP fibreglass, EPDM rubber and traditional felt for flat roofs, and uPVC for fascias, soffits, gutters and downpipes. We also install Velux windows and carry out rendering including Tyrolean finishes.",
  },
  {
    category: "Materials",
    q: "Which flat roofing material should I choose?",
    a: "EPDM rubber is the most durable and best-looking of the common options, with GRP fibreglass a close second for strength and longevity. Traditional felt remains a cost-effective choice, particularly for garages, sheds and outbuildings. We will advise based on the structure, how the roof is used and your budget.",
  },
  {
    category: "Materials",
    q: "Can you match my existing tiles?",
    a: "In most cases, yes. Where an exact match is no longer manufactured we will source the closest available match and agree it with you before work starts.",
  },
  {
    category: "Storm damage",
    q: "What should I do after storm damage?",
    a: "Stay off the roof, keep clear of any loose material, and call us. Storm damage and leaks should be dealt with quickly so water does not get into the structure. We will advise on how soon we can attend and make the roof safe.",
  },
  {
    category: "Storm damage",
    q: "Can you provide a report or quote for my insurer?",
    a: "Yes — we can set out the required work in writing so it can be submitted with an insurance claim.",
  },
  {
    category: "Storm damage",
    q: "How do I check my roof after a storm?",
    a: "From the ground, look for missing, cracked or displaced tiles, damaged flashing, loose ridge tiles and debris in the gutters. Inside, check the loft for daylight, damp patches and staining. If anything looks wrong, have it looked at professionally rather than climbing up yourself.",
  },
];

export const faqCategories = [
  "Repairs",
  "Replacement",
  "Quotes & payment",
  "Guarantees",
  "Service area",
  "Materials",
  "Storm damage",
] as const;

export const faqsByCategory = (category: string) => faqs.filter((f) => f.category === category);
