import { ArrowIcon } from "@/components/ui/icons";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

export function HomeHero() {
  return (
    <section className="home-hero" aria-labelledby="home-heading">
      <Container className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span className="eyebrow-rule" /> INDEPENDENT TAILORING <span className="eyebrow-dot" aria-hidden="true">·</span> SOHO</p>
          <h1 id="home-heading">Good clothes<br className="hero-break" /> deserve a<br className="hero-break" /> <em>better fit.</em></h1>
          <p className="hero-description">Expert alterations, careful repairs and personal tailoring. Make the clothes you love feel like they were made for you.</p>
          <div className="hero-actions">
            <ButtonLink href="/contact#enquiry">Request a quote <ArrowIcon /></ButtonLink>
            <a className="text-link" href="#services">Explore services <ArrowIcon /></a>
          </div>
          <a className="hero-location" href="/contact#visit"><span aria-hidden="true" className="location-pin"><svg viewBox="0 0 20 20" fill="none"><path d="M15.5 8c0 4-5.5 8-5.5 8S4.5 12 4.5 8a5.5 5.5 0 1 1 11 0Z" stroke="currentColor" strokeWidth="1.3"/><circle cx="10" cy="8" r="1.8" stroke="currentColor" strokeWidth="1.3"/></svg></span> 46 Berwick Street, London</a>
        </div>
        <figure className="hero-figure">
          <div className="hero-image">
            <Image src="/images/hero.webp" alt="Illustrative photograph of a tailor carefully adjusting a wool suit jacket by hand" fill preload sizes="(max-width: 900px) 100vw, (max-width: 1440px) 55vw, 760px" />
          </div>
          <figcaption><span>THE ART OF A BETTER FIT</span><span>F / T — LONDON</span></figcaption>
        </figure>
      </Container>
    </section>
  );
}
