import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { ArrowIcon } from "@/components/ui/icons";
import styles from "../information.module.css";

export const metadata: Metadata = {
  title: "Privacy Information",
  description: "How this independent Francesco Tailor website concept handles enquiry drafts and visitor information.",
};

export default function PrivacyPage() {
  return (
    <section className={styles.page} aria-labelledby="privacy-title">
      <Container>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Privacy</span>
        </nav>
        <div className={styles.intro}>
          <p className="eyebrow">WEBSITE CONCEPT</p>
          <h1 id="privacy-title">Privacy information.</h1>
          <p>How this independent website demonstration handles information when you explore its pages or prepare an enquiry.</p>
        </div>
        <div className={styles.content}>
          <div className={styles.notice}>
            This is an unofficial website concept, not the Francesco Tailor shop’s privacy notice or a live booking service.
          </div>
          <section aria-labelledby="draft-title">
            <h2 id="draft-title">Your enquiry draft</h2>
            <p>Details you enter into the enquiry form are used in your browser to prepare a draft. This website does not submit the form to a server, save it in a database or make an appointment. If you choose to copy the draft, it is placed on your device’s clipboard. You decide whether to share it separately.</p>
            <p>Please avoid including sensitive or unnecessary personal information.</p>
          </section>
          <section aria-labelledby="visit-title">
            <h2 id="visit-title">Visiting this website</h2>
            <p>This concept does not install advertising trackers or analytics scripts, or set its own non-essential cookies. Fonts and illustrative photographs are served with the website. The hosting provider may process technical request information, such as IP addresses and server logs, when delivering pages. Its practices depend on the eventual hosting arrangement.</p>
          </section>
          <section aria-labelledby="external-title">
            <h2 id="external-title">External links and contact</h2>
            <p>Links to maps, public listings and social media take you to external services, which have their own privacy practices. Calling the shop or sharing a draft outside this website is separate from using this concept.</p>
          </section>
          <section aria-labelledby="launch-title">
            <h2 id="launch-title">Before a live launch</h2>
            <p>If this design becomes the shop’s official website, the owner will need to confirm the actual hosting and enquiry arrangements and provide privacy information reflecting those arrangements.</p>
          </section>
          <Link href="/contact" className="text-link">Back to contact <ArrowIcon /></Link>
        </div>
      </Container>
    </section>
  );
}
