import { RatingStars } from "@/components/ui/icons";
import { site } from "@/lib/site";
import { Container } from "@/components/ui/container";

export function HomeTrust() {
  return (
    <section className="home-trust" aria-label="Why choose Francesco Tailor">
      <Container className="trust-grid">
        <div className="trust-item">
          <span className="trust-icon trust-stars" aria-hidden="true"><RatingStars /></span>
          <div><p className="trust-title">{site.rating} customer rating</p><p className="trust-detail">Google listing, {site.referenceDate}</p></div>
        </div>
        <div className="trust-item">
          <span className="trust-icon"><svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><circle cx="8" cy="23" r="4" stroke="currentColor" strokeWidth="1.4"/><circle cx="24" cy="23" r="4" stroke="currentColor" strokeWidth="1.4"/><path d="m11 20 14-15M21 20 7 5M16 14l0 1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg></span>
          <div><p className="trust-title">Care in every detail</p><p className="trust-detail">Fittings, alterations & repairs</p></div>
        </div>
        <div className="trust-item">
          <span className="trust-icon"><svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M25 12c0 7-9 14-9 14S7 19 7 12a9 9 0 1 1 18 0Z" stroke="currentColor" strokeWidth="1.4"/><circle cx="16" cy="12" r="3" stroke="currentColor" strokeWidth="1.4"/></svg></span>
          <div><p className="trust-title">In the heart of Soho</p><p className="trust-detail">Berwick Street, Central London</p></div>
        </div>
      </Container>
    </section>
  );
}
