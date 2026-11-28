import { PageHero } from "../components/sections/PageHero";
import { ProjectsShowcase } from "../components/sections/ProjectsShowcase";
import { FinalCTA } from "../components/sections/FinalCTA";
import { useSeo } from "../lib/seo";
import { projects } from "../data/projects";
import { BeforeAfter } from "../components/ui/BeforeAfter";
import { Reveal } from "../components/ui/Img";
import { SectionHeading } from "../components/ui/SectionHeading";

export default function OurWorkPage() {
  useSeo({
    title: "Our Work | Roofing Projects in Bristol | R.S.M. Roofing",
    description:
      "Photographs of recent roofing work in Bristol — full re-roofs, flat roof installations, lead valleys, roof repairs and roofline work, with a before-and-after comparison.",
    path: "/our-work",
    image: "/images/project-rereoof-wide-1500.jpg",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Our Work", path: "/our-work" },
    ],
  });

  const hero = projects[0];

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Our recent roofing work"
        intro="Re-roofs, flat roofs, leadwork and repairs carried out across Bristol. Genuine job photographs from R.S.M. Roofing — no borrowed portfolios."
        image="/images/project-reroof-progress-1500.webp"
        imageBase="/images/project-reroof-progress"
        widths={[900, 1500]}
        imageAlt="R.S.M. Roofing operative on a newly felted roof with scaffolding in place"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Our Work", path: "/our-work" },
        ]}
      />

      <section className="bg-white py-14 md:py-20">
        <div className="container-wide grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Before & after"
              title="The same roof, start to finish"
              intro="A full re-roof photographed at each stage: the failed covering stripped back, the new membrane and battens laid to gauge, and the finished roof re-tiled around the existing Velux window."
            />
          </div>
          <div className="lg:col-span-7">
            <Reveal>
              <BeforeAfter
                before={hero.before!}
                after={hero.after!}
                beforeAlt={hero.beforeAlt!}
                afterAlt={hero.afterAlt!}
                caption="Drag the handle — or focus it and use the arrow keys — to compare the original roof with the completed re-roof."
              />
            </Reveal>
          </div>
        </div>
      </section>

      <ProjectsShowcase withFilters />
      <FinalCTA
        headline="Want a roof like this on your home?"
        body="Every project starts with a free survey and an honest quotation. Tell us what you need and we will take it from there."
      />
    </>
  );
}
