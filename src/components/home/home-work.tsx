import Image from "next/image";
import { Container } from "@/components/ui/container";

const work = [
  { src: "/images/work-jacket.webp", title: "A considered silhouette", category: "Jacket & suit fit", alt: "Illustrative example of a cleanly fitted charcoal wool suit jacket" },
  { src: "/images/work-trousers.webp", title: "The perfect break", category: "Trouser finishing", alt: "Illustrative olive and stone trousers with neatly finished hems" },
  { src: "/images/work-detail.webp", title: "Details worth keeping", category: "Repairs & finishing", alt: "Illustrative close-up of a navy wool cuff with neatly finished seam and buttons" },
] as const;

export function HomeWork() {
  return (
    <section id="work" className="home-work" aria-labelledby="work-heading">
      <Container>
        <div className="work-heading">
          <div><p className="eyebrow">THE FINER DETAILS</p><h2 id="work-heading">The difference is in the fit.</h2></div>
          <p>From a carefully shaped jacket to a newly finished hem, small changes can give familiar clothes a new sense of purpose.</p>
        </div>
        <div className="work-grid">
          {work.map((item) => (
            <figure className="work-item" key={item.src}>
              <div className="work-image"><Image src={item.src} alt={item.alt} fill sizes="(max-width: 680px) 100vw, (max-width: 900px) 33vw, (max-width: 1440px) 36vw, 480px" /></div>
              <figcaption><p className="work-category">{item.category}</p><h3>{item.title}</h3></figcaption>
            </figure>
          ))}
        </div>
        <p className="work-disclosure">Illustrative examples of tailoring craftsmanship, not photographs of commissioned customer work.</p>
      </Container>
    </section>
  );
}
