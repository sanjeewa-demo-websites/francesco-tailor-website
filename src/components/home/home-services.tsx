import Image from "next/image";
import { Container } from "@/components/ui/container";

const services = [
  { number: "01", image: "/images/suits.webp", alt: "A charcoal wool suit jacket being measured at the sleeve", title: "Suit & jacket alterations", description: "From sleeve shortening to considered fit adjustments, give your favourite tailoring the attention it deserves.", details: "Sleeves · Waist · Jacket fit" },
  { number: "02", image: "/images/garments.webp", alt: "A tailor working on muted olive fabric beside hanging garments", title: "Clothing alterations", description: "Refine everyday and occasionwear garments with adjustments that respect the fabric and original design.", details: "Trousers · Denim · Dresses · Skirts" },
  { number: "03", image: "/images/repairs.webp", alt: "Hands carefully stitching a seam on a navy wool garment", title: "Repairs & refinements", description: "Bring well-loved pieces back into your wardrobe with careful mending and practical garment repairs.", details: "Seams · Zips · Buttons" },
] as const;

export function HomeServices() {
  return (
    <section className="home-services" id="services" aria-labelledby="services-heading">
      <Container>
        <div className="services-intro">
          <div>
            <p className="eyebrow">OUR EXPERTISE</p>
            <h2 id="services-heading">Wear it better.</h2>
          </div>
          <p>Whether it’s a small repair or a garment that needs a more considered fit, there’s value in making what you already own work beautifully for you.</p>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <article key={service.number} className="service-card">
              <div className="service-image">
                <Image src={service.image} alt={service.alt} fill sizes="(max-width: 680px) 100vw, (max-width: 900px) 40vw, (max-width: 1440px) 33vw, 440px" />
                <span className="service-number">{service.number}</span>
              </div>
              <div className="service-copy">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <p className="service-details">{service.details}</p>
                <a className="text-link service-link" href="#contact" aria-label={`Inquire about ${service.title.toLowerCase()}`}>Ask about this service <span aria-hidden="true">↗</span></a>
              </div>
            </article>
          ))}
        </div>
        <div className="services-footer">
          <p>Not sure what your garment needs? Start with a conversation.</p>
          <a href="#pricing" className="text-link">How quotations work <span aria-hidden="true">↗</span></a>
        </div>
      </Container>
    </section>
  );
}
