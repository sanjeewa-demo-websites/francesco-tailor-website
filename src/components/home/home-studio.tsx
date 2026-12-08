import { ArrowIcon } from "@/components/ui/icons";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button-link";

export function HomeStudio() {
  return (
    <section id="about" className="home-studio" aria-labelledby="studio-heading">
      <Container className="studio-grid">
        <figure className="studio-figure">
          <div className="studio-image"><Image src="/images/studio.webp" alt="Illustrative interior of an independent tailoring workshop with a sewing machine and hanging jackets" fill sizes="(max-width: 900px) 100vw, 50vw" /></div>
          <figcaption>Illustrative studio photograph</figcaption>
        </figure>
        <div className="studio-copy">
          <p className="eyebrow">THE PERSONAL TOUCH</p>
          <h2 id="studio-heading">Clothes with a story.<br />Craft with purpose.</h2>
          <p>Good tailoring is about listening, understanding the garment and taking care over the small things that make a meaningful difference.</p>
          <p>Francesco Tailor is an independent alterations shop on Berwick Street in Soho. This concept puts its hands-on service and personal approach at the centre of the experience.</p>
          <ButtonLink href="/about" variant="outline">Get to know Francesco Tailor <ArrowIcon /></ButtonLink>
        </div>
      </Container>
    </section>
  );
}
