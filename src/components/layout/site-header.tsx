"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/lib/site";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button-link";
import { Wordmark } from "./wordmark";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape" && open) {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <header id="top" className="site-header">
      <div className="announcement">Independent tailoring <span aria-hidden="true">·</span> Soho, London</div>
      <Container className="header-inner">
        <Wordmark />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>{item.label}</Link>)}
        </nav>
        <ButtonLink href="/contact#enquiry" className="desktop-cta">Request a quote <span aria-hidden="true">↗</span></ButtonLink>
        <button ref={trigger} type="button" className="menu-toggle" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          <span>{open ? "Close" : "Menu"}</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {open ? <path d="m5 5 14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.5"/> : <path d="M3 8h18M3 16h18" stroke="currentColor" strokeWidth="1.5"/>}
          </svg>
        </button>
      </Container>
      <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" hidden={!open}>
        <Container>
          {navigation.map((item) => <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={() => setOpen(false)}>{item.label}</Link>)}
          <Link href="/contact#enquiry" className="button-link button-link--primary mobile-quote" onClick={() => setOpen(false)}>Request a quote <span aria-hidden="true">↗</span></Link>
        </Container>
      </nav>
    </header>
  );
}
