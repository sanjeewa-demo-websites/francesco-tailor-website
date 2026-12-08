import Link from "next/link";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button-link";
import { ArrowIcon } from "@/components/ui/icons";
import styles from "./information.module.css";

export default function NotFound() {
  return (
    <Container>
      <section className={styles.missing} aria-labelledby="missing-title">
        <p className="eyebrow">404 · PAGE NOT FOUND</p>
        <h1 id="missing-title">A little off the stitch.</h1>
        <p>We couldn’t find the page you were looking for. You can return home or explore the tailoring services.</p>
        <div className={styles.actions}>
          <ButtonLink href="/">Return home <ArrowIcon /></ButtonLink>
          <Link href="/services" className="text-link">Explore services <ArrowIcon /></Link>
        </div>
      </section>
    </Container>
  );
}
