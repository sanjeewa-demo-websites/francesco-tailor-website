import { Container } from "@/components/ui/container";
import { Wordmark } from "./wordmark";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container className="footer-inner">
        <Wordmark />
        <div><p>{site.address}</p><p>Soho, London</p></div>
        <p className="concept-notice">{site.conceptNotice}</p>
      </Container>
    </footer>
  );
}
