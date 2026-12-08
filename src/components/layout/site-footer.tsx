import { ArrowIcon } from "@/components/ui/icons";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Wordmark } from "./wordmark";
import { navigation, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-main">
          <div className="footer-brand"><Wordmark /><p>Considered tailoring, alterations and garment care in the heart of Soho.</p></div>
          <nav className="footer-navigation" aria-label="Footer navigation">
            <h2>Explore</h2>
            <div>{navigation.filter((item) => item.href !== "/").map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</div>
          </nav>
          <div className="footer-contact"><h2>Visit</h2><address>{site.address}</address><a href={site.phoneHref}>{site.phone}</a><a href={site.instagramUrl}>Instagram <ArrowIcon /></a></div>
        </div>
        <div className="footer-bottom">
          <p className="concept-notice">{site.conceptNotice}</p>
          <div className="footer-meta-links">
            <Link href="/privacy">Privacy information</Link>
            <a className="back-to-top" href="#top">Back to top <ArrowIcon direction="up" /></a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
