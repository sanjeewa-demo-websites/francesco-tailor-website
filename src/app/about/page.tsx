import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button-link";
import { site } from "@/lib/site";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About the Tailor in Soho",
  description: "Discover the personal fitting experience, garment care and Soho location behind the Francesco Tailor independent website concept.",
};

const fittingPrinciples = [
  { number: "01", title: "Start with the wearer", description: "Every body, garment and preference is different. Talk about how you want your clothes to feel, not just how they look." },
  { number: "02", title: "Respect the garment", description: "Consider the fabric, lining and original construction before deciding which alterations or repairs are suitable." },
  { number: "03", title: "Care for the details", description: "From the first pin to the finished hem, the small adjustments can make the biggest difference to the way you wear a piece." },
] as const;

export default function AboutPage() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="about-title">
        <Container>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">About</span>
          </nav>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className="eyebrow">ABOUT FRANCESCO TAILOR</p>
              <h1 id="about-title">Tailoring with a <em>personal touch.</em></h1>
              <p className={styles.lead}>Good clothes deserve to be worn, loved and looked after. A little care and a considered fit can change the way you feel in them.</p>
              <div className={styles.actions}>
                <ButtonLink href="/contact#visit">Visit the studio <span aria-hidden="true">↗</span></ButtonLink>
                <Link className="text-link" href="/services">Explore services <span aria-hidden="true">↗</span></Link>
              </div>
            </div>
            <figure className={styles.heroFigure}>
              <div className={styles.heroImage}>
                <Image src="/images/studio.webp" alt="Illustrative tailoring workshop with a sewing machine, fabrics and hanging jackets in warm natural light" fill preload sizes="(max-width: 820px) 100vw, (max-width: 1440px) 52vw, 760px" />
              </div>
              <figcaption>Illustrative workshop photograph <span>SOHO · LONDON</span></figcaption>
            </figure>
          </div>
        </Container>
      </section>

      <section className={styles.introduction} aria-labelledby="studio-title">
        <Container className={styles.storyGrid}>
          <div>
            <p className="eyebrow">THE SHOP ON BERWICK STREET</p>
            <h2 id="studio-title">A place for the clothes you love.</h2>
          </div>
          <div className={styles.storyCopy}>
            <p>{site.name} is an independent tailoring shop listed at {site.address}. The focus of this website concept is straightforward: help customers find the right alteration or repair and know what to expect before visiting.</p>
            <p>Whether it is a jacket that needs a closer fit, a trouser hem that needs finishing or a favourite garment in need of repair, start by discussing what you would like to change.</p>
            <Link className="text-link" href="/our-work">A closer look at the craft <span aria-hidden="true">↗</span></Link>
          </div>
        </Container>
      </section>

      <section className={styles.approach} aria-labelledby="approach-title">
        <Container className={styles.approachGrid}>
          <figure className={styles.approachFigure}>
            <div className={styles.approachImage}>
              <Image src="/images/hero.webp" alt="Illustrative photograph of a tailor making a careful adjustment to a wool suit during a fitting" fill sizes="(max-width: 820px) 100vw, (max-width: 1440px) 47vw, 650px" />
            </div>
            <figcaption>THE FITTING · ILLUSTRATIVE PHOTOGRAPH</figcaption>
          </figure>
          <div className={styles.approachCopy}>
            <p className="eyebrow">THE FITTING EXPERIENCE</p>
            <h2 id="approach-title">What makes a good fit?</h2>
            <ol className={styles.principles}>
              {fittingPrinciples.map(item => (
                <li key={item.number}><span aria-hidden="true">{item.number}</span><div><h3>{item.title}</h3><p>{item.description}</p></div></li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className={styles.reputation} aria-labelledby="reputation-title">
        <Container className={styles.reputationGrid}>
          <div>
            <p className="eyebrow">A LOCAL REPUTATION</p>
            <h2 id="reputation-title">Good work speaks for itself.</h2>
            <p className={styles.bodyCopy}>Choosing a tailor is a personal decision. Public reviews can help you get a sense of other customers’ experiences before you visit.</p>
            <a href={site.mapsUrl} className="text-link">Read public Google reviews <span aria-hidden="true">↗</span></a>
          </div>
          <div className={styles.ratingPanel}>
            <div className={styles.ratingRow}><span className={styles.ratingNumber}>{site.rating}</span><div><p className={styles.stars} aria-label={`${site.rating} out of 5 stars`}>★★★★★</p><p>Google rating</p></div></div>
            <p className={styles.reviewCount}>{site.reviewCount} reviews</p>
            <p className={styles.ratingNote}>From the supplied business listing snapshot, {site.referenceDate}. Ratings and review counts may change.</p>
          </div>
        </Container>
      </section>

      <section className={styles.visit} aria-labelledby="about-visit-title">
        <Container className={styles.visitGrid}>
          <div>
            <p className="eyebrow">COME AND SAY HELLO</p>
            <h2 id="about-visit-title">In the heart of Soho.</h2>
            <p>Bring your garment, the adjustments you have in mind and any questions about getting the right fit.</p>
          </div>
          <div className={styles.visitDetails}>
            <address>{site.name}<br />{site.address}<br />United Kingdom</address>
            <a href={site.directionsUrl} className="button-link visit-primary">Get directions <span aria-hidden="true">↗</span></a>
            <Link href="/contact#visit" className="button-link visit-secondary">Contact & opening hours <span aria-hidden="true">↗</span></Link>
          </div>
        </Container>
      </section>
    </>
  );
}
