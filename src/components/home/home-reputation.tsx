import { ArrowIcon, RatingStars } from "@/components/ui/icons";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";

const themes = [
  { title: "Careful workmanship", description: "Customers commonly highlight precise fit adjustments and attention to garment details." },
  { title: "Personal service", description: "Friendly, helpful communication and taking time to understand what a customer needs." },
  { title: "Timely alterations", description: "Reviewers often mention prompt repairs and thoughtful help with time-sensitive requests." },
] as const;

export function HomeReputation() {
  return (
    <section className="home-reputation" aria-labelledby="reputation-heading">
      <Container className="reputation-grid">
        <div className="reputation-summary">
          <p className="eyebrow">A LOCAL REPUTATION</p>
          <h2 id="reputation-heading">Good work travels by word of mouth.</h2>
          <div className="rating-display"><span className="rating-number">{site.rating}</span><div><div className="rating-stars"><RatingStars /></div><p className="rating-caption">Google rating</p></div></div>
          <p className="rating-source">{site.reviewCount} reviews in the supplied listing snapshot · {site.referenceDate}. Current rating and count may change.</p>
          <a href={site.mapsUrl} className="text-link">Read the public Google reviews <ArrowIcon /></a>
        </div>
        <div className="reputation-themes">
          <p className="reputation-label">WHAT CUSTOMERS APPRECIATE</p>
          {themes.map((theme, i) => (
            <div className="reputation-theme" key={theme.title}>
              <span aria-hidden="true">0{i+1}</span><div><h3>{theme.title}</h3><p>{theme.description}</p></div>
            </div>
          ))}
          <p className="reputation-note">Summarised themes from public feedback, not verbatim customer testimonials.</p>
        </div>
      </Container>
    </section>
  );
}
