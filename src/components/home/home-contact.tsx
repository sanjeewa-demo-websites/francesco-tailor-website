import Link from "next/link";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";

export function HomeContact() {
  return (
    <section id="contact" className="home-contact" aria-labelledby="contact-heading">
      <Container className="visit-grid">
        <div className="visit-intro">
          <p className="eyebrow">COME AND SAY HELLO</p>
          <h2 id="contact-heading">In the heart<br />of Soho.</h2>
          <p>Bring the clothes you love, the adjustments you have in mind, and any questions about making them fit a little better.</p>
          <div className="visit-actions">
            <Link className="button-link visit-primary" href="/contact#enquiry">Prepare an enquiry <span aria-hidden="true">↗</span></Link>
            <a className="button-link visit-secondary" href={site.directionsUrl}>Get directions <span aria-hidden="true">↗</span></a>
            <a className="button-link visit-secondary" href={site.phoneHref}>Call the shop <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="visit-details">
          <div className="visit-detail"><p className="visit-label">FIND THE SHOP</p><address>{site.name}<br />{site.address}<br />United Kingdom</address><a className="visit-link" href={site.mapsUrl}>View on Google Maps <span aria-hidden="true">↗</span></a></div>
          <div className="visit-detail"><p className="visit-label">LISTED OPENING HOURS</p><dl>{site.hours.map((hour) => <div key={hour.days}><dt>{hour.days}</dt><dd>{hour.times}</dd></div>)}</dl><p className="visit-note">Confirm opening hours and availability before travelling.</p></div>
          <div className="visit-detail"><p className="visit-label">GET IN TOUCH</p><a href={site.phoneHref} className="visit-phone">{site.phone}</a><br /><a className="visit-link" href={site.instagramUrl}>Instagram <span aria-hidden="true">↗</span></a></div>
          <p className="visit-note visit-disclosure">Public business details from the reference listing. This is an independent design concept, not a live booking website.</p>
        </div>
      </Container>
    </section>
  );
}
