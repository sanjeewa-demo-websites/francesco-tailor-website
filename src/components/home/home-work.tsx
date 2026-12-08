import { ArrowIcon } from "@/components/ui/icons";
import Image from "next/image";
import { Container } from "@/components/ui/container";

import Link from "next/link";
import { work } from "@/lib/work";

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
              <figcaption><p className="work-category">{item.category}</p><h3><Link href={`/our-work#${item.id}`}>{item.title} <ArrowIcon /></Link></h3></figcaption>
            </figure>
          ))}
        </div>
        <div className="work-footer"><p className="work-disclosure">Illustrative examples of tailoring craftsmanship, not photographs of commissioned customer work.</p><Link href="/our-work" className="text-link">Explore our work <ArrowIcon /></Link></div>
      </Container>
    </section>
  );
}
