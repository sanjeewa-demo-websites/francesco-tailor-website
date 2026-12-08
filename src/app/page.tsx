import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { HomeHero } from "@/components/home/home-hero";
import { HomeTrust } from "@/components/home/home-trust";
import { HomeServices } from "@/components/home/home-services";
import { HomeStudio } from "@/components/home/home-studio";
import { site } from "@/lib/site";

const sections = [
  { id: "pricing", label: "QUOTATIONS", title: "An individual approach", description: "A quotation depends on the garment and the work involved. A verified price guide will be added with the studio’s approval." },
  { id: "work", label: "OUR WORK", title: "The finer details", description: "A space for selected tailoring and repair projects, with photographs approved by the studio." },
] as const;

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeTrust />
      <HomeServices />
      <HomeStudio />
      <section className="foundation-sections" aria-label="Additional information">
        <Container className="section-grid">
          {sections.map((section) => (
            <article id={section.id} key={section.id} className="foundation-section">
              <SectionHeading eyebrow={section.label}>{section.title}</SectionHeading>
              <p>{section.description}</p>
            </article>
          ))}
        </Container>
      </section>
      <section id="contact" className="foundation-contact">
        <Container className="contact-inner">
          <SectionHeading eyebrow="VISIT THE STUDIO">In the heart of Soho.</SectionHeading>
          <div><p>{site.address}</p><p className="concept-notice">Contact and quotation functionality will be connected only with the business’s approval.</p></div>
        </Container>
      </section>
    </>
  );
}
