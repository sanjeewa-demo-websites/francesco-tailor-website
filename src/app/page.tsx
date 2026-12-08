import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { site } from "@/lib/site";

const sections = [
  { id: "services", label: "01 / Services", title: "Alterations & tailoring", description: "Considered adjustments for suits, jackets, trousers and everyday garments." },
  { id: "pricing", label: "02 / Pricing", title: "An individual approach", description: "A quotation depends on the garment and the work involved. A verified price guide will be added with the studio’s approval." },
  { id: "work", label: "03 / Our work", title: "The finer details", description: "A space for selected tailoring and repair projects, with photographs approved by the studio." },
  { id: "about", label: "04 / About", title: "Independent craftsmanship", description: "A personal approach to clothing alterations in the heart of Soho." },
] as const;

export default function Home() {
  return (
    <>
      <section className="foundation-intro">
        <Container className="foundation-grid">
          <div className="foundation-copy">
            <p className="eyebrow">SOHO, LONDON <span aria-hidden="true">/</span> TAILORING & ALTERATIONS</p>
            <h1>Good clothes deserve<br className="desktop-break" /> a better fit.</h1>
            <p className="intro-description">Thoughtful alterations and personal craftsmanship. A contemporary website concept for an independent London tailor.</p>
            <div className="foundation-actions">
              <ButtonLink href="#services">Explore services <span aria-hidden="true">↗</span></ButtonLink>
              <ButtonLink href="#contact" variant="outline">Visit the studio</ButtonLink>
            </div>
          </div>
          <div className="foundation-panel" aria-hidden="true">
            <span className="panel-label">F / T</span>
            <svg viewBox="0 0 320 300" fill="none">
              <path d="M98 21 65 49 24 77 48 182 85 171 90 276 232 276 237 171 272 182 296 77 255 49 222 21 160 46Z" stroke="currentColor" strokeWidth="1"/>
              <path d="M98 21 141 102l19-56 19 56 43-81M65 49l52 81-27 146M255 49l-52 81 29 146M160 46v230M119 149h-27M201 149h27M48 182l37-11M237 171l35 11" stroke="currentColor" strokeWidth="1" strokeDasharray="5 5"/>
              <path d="M99 226h36m50 0h36M155 142h10m-10 35h10m-10 35h10" stroke="currentColor" strokeWidth="1.2"/>
            </svg>
            <span className="panel-caption">Form · fit · finish</span>
          </div>
        </Container>
      </section>
      <section className="foundation-sections" aria-label="Homepage section preview">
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
          <SectionHeading eyebrow="05 / Visit the studio">In the heart of Soho.</SectionHeading>
          <div><p>{site.address}</p><p className="concept-notice">Contact and quotation functionality will be connected only with the business’s approval.</p></div>
        </Container>
      </section>
    </>
  );
}
