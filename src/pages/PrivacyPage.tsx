import { PageHero } from "../components/sections/PageHero";
import { site } from "../data/site";
import { useSeo } from "../lib/seo";

export default function PrivacyPage() {
  useSeo({
    title: "Privacy & Cookie Policy | R.S.M. Roofing Bristol",
    description:
      "How R.S.M. Roofing Bristol collects, uses and protects personal information submitted through this website, and the cookies this site uses.",
    path: "/privacy",
    noindex: false,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Privacy & Cookie Policy", path: "/privacy" },
    ],
  });

  const sections = [
    {
      h: "Who we are",
      p: [
        `This website is operated by R.S.M. Roofing Bristol, of ${site.addressLines.join(", ")}, United Kingdom. You can contact us on ${site.phoneDisplay} or at ${site.email}.`,
      ],
    },
    {
      h: "What information we collect",
      p: [
        "When you submit the quote request form we collect the name, telephone number, email address, postcode and description of the work you provide, together with any photograph you choose to upload. If you call, email or message us on WhatsApp we hold that correspondence so we can respond to your enquiry.",
      ],
    },
    {
      h: "Why we use it",
      p: [
        "Your information is used solely to respond to your enquiry, arrange a survey, prepare and issue a quotation and, where you instruct us, carry out and administer roofing work. This is our legitimate interest in responding to a request you have made, and where relevant the performance of a contract with you.",
      ],
    },
    {
      h: "How it is stored and shared",
      p: [
        "Enquiries are sent to R.S.M. Roofing and are not sold, rented or shared with third parties for marketing. Where a third-party form delivery service is used to transmit the form, that provider processes the submission on our behalf. Photographs are used only to understand the scope of the roofing work.",
      ],
    },
    {
      h: "How long we keep it",
      p: [
        "Enquiry correspondence is kept only as long as necessary to deal with your request and, where work is instructed, for as long as required for guarantee, accounting and legal purposes.",
      ],
    },
    {
      h: "Cookies",
      p: [
        "This website does not set advertising or analytics cookies of its own. The contact page embeds a Google Map, which may set third-party cookies from Google when it loads; you can block third-party cookies in your browser without affecting the rest of the site.",
      ],
    },
    {
      h: "Your rights",
      p: [
        `You have the right to ask for a copy of the information we hold about you, to have it corrected or erased, and to object to its use. To exercise any of these rights, contact us on ${site.phoneDisplay} or at ${site.email}. If you are not satisfied with our response you can complain to the Information Commissioner's Office (ico.org.uk).`,
      ],
    },
    {
      h: "Changes to this policy",
      p: ["We may update this policy from time to time. The current version is the one published on this page."],
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy & Cookie Policy"
        intro="How information you send us through this website is used, stored and protected."
        image="/images/service-roofline-1100.webp"
        imageBase="/images/service-roofline"
        widths={[700, 1100]}
        imageAlt="Gutter and fascia detail on a tiled roof"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Privacy & Cookie Policy", path: "/privacy" },
        ]}
        aspect="min-h-[34vh] md:min-h-[38vh]"
      />

      <section className="bg-ivory py-14 md:py-20">
        <div className="container-wide max-w-3xl">
          <div className="space-y-9">
            {sections.map((s) => (
              <div key={s.h}>
                <h2 className="font-display text-[1.1rem] font-bold text-navy">{s.h}</h2>
                {s.p.map((p) => (
                  <p key={p.slice(0, 30)} className="mt-2.5 text-[0.9rem] leading-[1.85] text-navy/70">
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-12 border-t border-navy/10 pt-6 text-[0.8rem] leading-relaxed text-navy/55">
            <p className="font-semibold text-navy">R.S.M. Roofing Bristol</p>
            <p className="mt-1">{site.addressLines.join(", ")}</p>
            <p className="mt-1">
              <a href={site.phoneHref} className="font-medium text-burnt">
                {site.phoneDisplay}
              </a>{" "}
              ·{" "}
              <a href={site.emailHref} className="font-medium text-burnt">
                {site.email}
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
