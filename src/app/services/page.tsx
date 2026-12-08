import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import styles from "./services.module.css";

export const metadata: Metadata = {
  title: "Tailoring & Alterations in Soho",
  description: "Explore suit and jacket alterations, clothing adjustments and garment repairs at Francesco Tailor, an independent website concept for a Soho tailor.",
};

const questions = [
  { question: "Can you assess a garment before I decide?", answer: "A fitting or garment assessment is the best way to discuss suitable adjustments, cost and timing. Contact the shop directly to confirm availability." },
  { question: "What affects the cost of an alteration?", answer: "Fabric, lining, construction, the type of adjustment and the amount of work can all affect the price. Confirm the quotation before agreeing to the work." },
  { question: "What if my garment is needed for a special occasion?", answer: "Let the tailor know your deadline as early as possible. Bring any accessories or shoes relevant to the fitting, and check whether the requested work can be completed in time." },
] as const;

export default function ServicesPage() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="services-title">
        <Container>
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
            <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Services</span>
          </nav>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className="eyebrow">OUR EXPERTISE · SOHO, LONDON</p>
              <h1 id="services-title">Clothes that<br /> fit <em>beautifully.</em></h1>
              <p>Considered alterations, clothing repairs and personal fittings. Find the right service for the clothes you already love.</p>
              <div className={styles.actions}>
                <ButtonLink href="/contact#enquiry">Request a quote <span aria-hidden="true">↗</span></ButtonLink>
                <a className="text-link" href="#services-list">Explore services <span aria-hidden="true">↓</span></a>
              </div>
            </div>
            <figure className={styles.heroFigure}>
              <div className={styles.heroImage}>
                <Image src="/images/work-detail.webp" alt="Illustrative close-up of carefully finished stitching and buttons on a navy wool cuff" fill preload sizes="(max-width: 800px) 100vw, (max-width: 1440px) 46vw, 620px" />
              </div>
              <figcaption>MADE TO BE WORN · ATTENTION TO DETAIL</figcaption>
            </figure>
          </div>
        </Container>
      </section>

      <nav className={styles.jumpNav} aria-label="Service categories">
        <Container className={styles.jumpGrid}>
          {services.map(service => <a href={`#${service.id}`} key={service.id}><span aria-hidden="true">{service.number}</span>{service.shortTitle}<span aria-hidden="true" className={styles.jumpArrow}>↓</span></a>)}
          <a href="#pricing"><span aria-hidden="true">04</span>Quotations<span aria-hidden="true" className={styles.jumpArrow}>↓</span></a>
        </Container>
      </nav>

      <section className={styles.catalogue} id="services-list" aria-labelledby="catalogue-title">
        <Container>
          <div className={styles.catalogueIntro}>
            <div><p className="eyebrow">FIND THE RIGHT SERVICE</p><h2 id="catalogue-title">A fit for every wardrobe.</h2></div>
            <p>Not every garment needs the same approach. Explore the kinds of adjustments and repairs you can discuss with the tailor. Suitability and availability are confirmed in person.</p>
          </div>
          {services.map(service => (
            <article className={styles.serviceRow} id={service.id} key={service.id} aria-labelledby={`${service.id}-title`}>
              <figure className={styles.serviceFigure}>
                <div className={styles.servicePhoto}>
                  <Image src={service.image} alt={service.alt} fill sizes="(max-width: 800px) 100vw, (max-width: 1440px) 46vw, 590px" />
                  <span className={styles.photoNumber} aria-hidden="true">{service.number}</span>
                </div>
              </figure>
              <div className={styles.serviceContent}>
                <p className="eyebrow">SERVICE {service.number}</p>
                <h3 id={`${service.id}-title`}>{service.title}</h3>
                <p className={styles.serviceIntro}>{service.intro}</p>
                <p className={styles.listLabel}>Examples to discuss</p>
                <ul className={styles.exampleList}>{service.examples.map(example => <li key={example}>{example}</li>)}</ul>
                <p className={styles.advice}><strong>For your fitting</strong> {service.advice}</p>
                <ButtonLink href={`/contact?service=${service.id}#enquiry`} variant="outline">Enquire about this service <span aria-hidden="true">↗</span></ButtonLink>
              </div>
            </article>
          ))}
          <div className={styles.collectionFooter}><p className={styles.disclosure}>Illustrative photography and service examples. Confirm the actual scope of work with the shop.</p><Link href="/our-work" className="text-link">Explore tailoring craftsmanship <span aria-hidden="true">↗</span></Link></div>
        </Container>
      </section>

      <section className={styles.pricing} id="pricing" aria-labelledby="quote-title">
        <Container className={styles.pricingGrid}>
          <div>
            <p className="eyebrow">QUOTATIONS & TIMING</p>
            <h2 id="quote-title">The right work, at the right price.</h2>
            <p className={styles.bodyCopy}>Every garment is different. A price is best agreed after the tailor has seen its fabric, construction and fit. No fixed rates or guaranteed turnaround times are advertised here.</p>
            <ButtonLink href="/contact#enquiry">Ask for a quotation <span aria-hidden="true">↗</span></ButtonLink>
          </div>
          <ol className={styles.quoteSteps}>
            <li><span>01</span><div><h3>Bring your garment</h3><p>Show the tailor what needs adjusting or repairing.</p></div></li>
            <li><span>02</span><div><h3>Discuss the work</h3><p>Agree on the appropriate alterations and any fitting requirements.</p></div></li>
            <li><span>03</span><div><h3>Confirm your quotation</h3><p>Check the price and collection date directly before proceeding.</p></div></li>
          </ol>
        </Container>
      </section>

      <section className={styles.faq} aria-labelledby="services-faq-title">
        <Container className={styles.faqGrid}>
          <div><p className="eyebrow">BEFORE YOUR FITTING</p><h2 id="services-faq-title">A few useful answers.</h2><p className={styles.bodyCopy}>For anything more specific, talk to the shop about your garment.</p></div>
          <div>{questions.map(item => (
            <details className="faq-item" name="services-faq" key={item.question}>
              <summary><span>{item.question}</span><span className="faq-indicator" aria-hidden="true" /></summary>
              <p>{item.answer}</p>
            </details>
          ))}</div>
        </Container>
      </section>

      <section className={styles.contact} aria-labelledby="services-contact-title">
        <Container className={styles.contactGrid}>
          <div><p className="eyebrow">VISIT THE SHOP</p><h2 id="services-contact-title">Let’s find your fit.</h2><p>Discuss your garment, what you would like to change and when you need it.</p></div>
          <div className={styles.contactActions}>
            <address>{site.address}</address>
            <ButtonLink href="/contact#visit" className="visit-primary">Contact & opening hours <span aria-hidden="true">↗</span></ButtonLink>
            <a className="button-link visit-secondary" href={site.phoneHref}>Call the shop <span aria-hidden="true">↗</span></a>
          </div>
        </Container>
      </section>
    </>
  );
}
