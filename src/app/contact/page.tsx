import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";
import { EnquiryForm } from "./enquiry-form";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact & Quotation Enquiries in Soho",
  description: "Find the Francesco Tailor shop in Soho, view contact details and prepare a tailoring enquiry in this independent website concept.",
};

export default function ContactPage() {
  return (
    <>
      <section className={styles.intro} aria-labelledby="contact-title">
        <Container>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Contact</span>
          </nav>
          <div className={styles.introGrid}>
            <div><p className="eyebrow">CONTACT · SOHO, LONDON</p><h1 id="contact-title">Let’s talk about <em>your fit.</em></h1></div>
            <p>Have a garment that needs adjusting or repairing? Tell the tailor what you have in mind, or call the shop directly to discuss a visit.</p>
          </div>
        </Container>
      </section>

      <section className={styles.mainSection} aria-label="Enquiries and visit information">
        <Container className={styles.mainGrid}>
          <div className={styles.enquiry} id="enquiry">
            <p className="eyebrow">A STARTING POINT</p>
            <h2>Prepare your enquiry.</h2>
            <p className={styles.formIntro}>Choose a service and describe what you need. A clear description is a useful starting point for a conversation about suitability, price and timing.</p>
            <p className={styles.demoNote}><strong>Demo enquiry form</strong> This website concept prepares a draft on your device only. It does not send a message, make a booking or store your enquiry.</p>
            <Suspense fallback={<p className={styles.formLoading}>Preparing the enquiry form… If it does not load, call the shop directly.</p>}>
              <EnquiryForm />
            </Suspense>
            <noscript><p className={styles.formLoading}>Enable JavaScript to prepare an enquiry draft, or use the contact details on this page.</p></noscript>
          </div>

          <aside className={styles.visit} id="visit" aria-labelledby="visit-title">
            <p className="eyebrow">COME AND SAY HELLO</p>
            <h2 id="visit-title">Visit the studio.</h2>
            <div className={styles.visitBlock}>
              <h3>Find the shop</h3>
              <address>{site.name}<br />{site.address}<br />United Kingdom</address>
              <a href={site.directionsUrl} className="button-link visit-primary">Get directions <span aria-hidden="true">↗</span></a>
              <a href={site.mapsUrl} className="visit-link">View Google Maps listing <span aria-hidden="true">↗</span></a>
            </div>
            <div className={styles.visitBlock}>
              <h3>Speak with the shop</h3>
              <a href={site.phoneHref} className={styles.phone}>{site.phone}</a>
              <a href={site.phoneHref} className="button-link visit-secondary">Call the shop <span aria-hidden="true">↗</span></a>
              <a href={site.instagramUrl} className="visit-link">Instagram <span aria-hidden="true">↗</span></a>
            </div>
            <div className={styles.visitBlock}>
              <h3>Listed opening hours</h3>
              <dl className={styles.hours}>{site.hours.map(hour => <div key={hour.days}><dt>{hour.days}</dt><dd>{hour.times}</dd></div>)}</dl>
              <p className={styles.visitNote}>Please confirm opening hours and availability before travelling. Details are from the supplied public business reference.</p>
            </div>
          </aside>
        </Container>
      </section>

      <section className={styles.guidance} aria-labelledby="guidance-title">
        <Container>
          <div className={styles.guidanceIntro}>
            <div><p className="eyebrow">BEFORE YOUR VISIT</p><h2 id="guidance-title">Make the most of your fitting.</h2></div>
            <p>Not sure what you need? Start with the garment itself and a quick conversation. <Link className="text-link" href="/services">Explore the services <span aria-hidden="true">↗</span></Link></p>
          </div>
          <div className={styles.guidanceGrid}>
            {[
              { number: "01", title: "Bring the garment", description: "Bring the garment you want altered or repaired, plus the shoes or layers you normally wear with it." },
              { number: "02", title: "Mention your deadline", description: "If it is for an event or a time-sensitive request, explain when you need it. Confirm availability with the shop." },
              { number: "03", title: "Agree the details", description: "Discuss what is suitable, the quotation and the collection date before the work goes ahead." },
            ].map(item => (
              <div className={styles.guidanceItem} key={item.number}><span aria-hidden="true">{item.number}</span><h3>{item.title}</h3><p>{item.description}</p></div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
