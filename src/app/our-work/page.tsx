import { ArrowIcon } from "@/components/ui/icons";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button-link";
import { work } from "@/lib/work";
import styles from "./work.module.css";

export const metadata: Metadata = {
  title: "Our Work & Tailoring Craft",
  description: "An illustrative look at suit fit, trouser finishing and garment repair for the Francesco Tailor website concept in Soho, London.",
};

export default function OurWorkPage() {
  return (
    <>
      <section className={styles.intro} aria-labelledby="work-title">
        <Container>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Our work</span>
          </nav>
          <div className={styles.introGrid}>
            <div>
              <p className="eyebrow">OUR WORK · THE FINER DETAILS</p>
              <h1 id="work-title">A closer look<br /> at the <em>craft.</em></h1>
            </div>
            <div className={styles.introCopy}>
              <p>Great tailoring is often in the things you barely notice: a clean line, a comfortable fit, a carefully finished seam. Explore the details that can make a garment feel a little more like your own.</p>
              <p className={styles.notice}>An illustrative collection of tailoring techniques. These images are not commissioned customer projects or before-and-after photographs.</p>
            </div>
          </div>
          <nav className={styles.index} aria-label="Work categories">
            {work.map(item => (
              <a href={`#${item.id}`} key={item.id}><span aria-hidden="true">{item.number}</span>{item.category}<ArrowIcon direction="down" className={styles.indexArrow} /></a>
            ))}
          </nav>
        </Container>
      </section>

      <div className={styles.collection}>
        <Container>
          {work.map((item, index) => (
            <section className={styles.feature} id={item.id} key={item.id} aria-labelledby={`${item.id}-title`}>
              <div className={styles.photos}>
                <figure className={styles.mainFigure}>
                  <div className={styles.mainPhoto}>
                    <Image src={item.src} alt={item.alt} fill preload={index === 0} sizes="(max-width: 520px) 60vw, (max-width: 1000px) 55vw, (max-width: 1440px) 38vw, 510px" />
                  </div>
                  <figcaption><span>{item.resultCaption}</span><span aria-hidden="true">FIG. {item.number}A</span></figcaption>
                </figure>
                <figure className={styles.detailFigure}>
                  <div className={styles.detailPhoto}>
                    <Image src={item.processSrc} alt={item.processAlt} fill sizes="(max-width: 520px) 45vw, (max-width: 1000px) 36vw, (max-width: 1440px) 23vw, 320px" />
                  </div>
                  <figcaption><span>{item.processCaption}</span><span aria-hidden="true">FIG. {item.number}B</span></figcaption>
                </figure>
              </div>
              <div className={styles.featureCopy}>
                <p className="eyebrow">{item.number} / {item.category}</p>
                <h2 id={`${item.id}-title`}>{item.title}.</h2>
                <p className={styles.description}>{item.description}</p>
                <ul className={styles.details} aria-label="Areas of attention">{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
                <Link className="text-link" href={item.serviceHref} aria-label={`Explore this service: ${item.category}`}>Explore this service <ArrowIcon /></Link>
              </div>
            </section>
          ))}
        </Container>
      </div>

      <section className={styles.philosophy} aria-labelledby="work-philosophy">
        <Container className={styles.philosophyGrid}>
          <div><p className="eyebrow">CONSIDERED GARMENT CARE</p><h2 id="work-philosophy">Good clothes are worth keeping.</h2></div>
          <div>
            <p>Before replacing a garment, consider what could be adjusted, repaired or refined. The best approach depends on its fabric, construction and the way you want to wear it.</p>
            <p>Bring your garment along and discuss the possibilities with the tailor.</p>
            <ButtonLink href="/services" variant="outline">Explore tailoring services <ArrowIcon /></ButtonLink>
          </div>
        </Container>
      </section>

      <section className={styles.contact} aria-labelledby="work-contact">
        <Container className={styles.contactGrid}>
          <div><p className="eyebrow">START WITH A CONVERSATION</p><h2 id="work-contact">Something in your wardrobe needs a better fit?</h2><p>Tell the tailor what you have in mind and discuss the right approach for your garment.</p></div>
          <div className={styles.actions}>
            <Link href="/contact#enquiry" className="button-link visit-primary">Request a quote <ArrowIcon /></Link>
            <Link href="/services#pricing" className="button-link visit-secondary">How quotations work <ArrowIcon /></Link>
          </div>
        </Container>
      </section>
    </>
  );
}
