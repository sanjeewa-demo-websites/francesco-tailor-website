import { ArrowIcon } from "@/components/ui/icons";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button-link";

const groups = [
  { title: "Everyday alterations", details: "Trouser hems, waist adjustments and simple garment refinements." },
  { title: "Suit & formalwear", details: "Jacket fit, sleeve adjustments and more involved tailoring." },
  { title: "Repairs", details: "Seams, buttons, zips and other garment repairs." },
] as const;

export function HomePricing() {
  return (
    <section id="pricing" className="home-pricing" aria-labelledby="pricing-heading">
      <Container className="pricing-grid">
        <div className="pricing-copy">
          <p className="eyebrow">A FAIR APPROACH TO PRICING</p>
          <h2 id="pricing-heading">Every garment is different.</h2>
          <p>The fabric, construction and complexity of an alteration all make a difference. A personal assessment is the best way to confirm the work and receive an accurate quotation.</p>
          <ButtonLink href="/contact#enquiry">Ask for a quotation <ArrowIcon /></ButtonLink>
        </div>
        <div className="pricing-list">
          {groups.map((group) => <div className="pricing-row" key={group.title}><div><h3>{group.title}</h3><p>{group.details}</p></div><span>On assessment</span></div>)}
          <p className="pricing-note">Guide only. Confirm the price and completion date directly with the shop before work begins.</p>
        </div>
      </Container>
    </section>
  );
}
