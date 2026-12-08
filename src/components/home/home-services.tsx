import Image from "next/image";
import { Container } from "@/components/ui/container";

import Link from "next/link";
import { services } from "@/lib/services";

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
                <Link className="text-link service-link" href={`/services#${service.id}`} aria-label={`Explore ${service.title.toLowerCase()}`}>Explore this service <span aria-hidden="true">↗</span></Link>
              </div>
            </article>
          ))}
        </div>
        <div className="services-footer">
          <p>Not sure what your garment needs? Start with a conversation.</p>
          <Link href="/services" className="text-link">View all services <span aria-hidden="true">↗</span></Link>
        </div>
      </Container>
    </section>
  );
}
