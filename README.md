# Francesco Tailor — website concept

An independent, unofficial website concept for a Soho tailoring studio. This is a design demonstration, not a commissioned or official site.

## Development

Use Node.js 20.9 or newer (verified with Node.js 24.22.3).

```sh
npm ci --include=dev
npm run dev
```

Open http://localhost:3000. Stop the development server before testing the production build.

```sh
npm run lint
npm run build
npx tsc --noEmit
npm start
```

## Foundation

- Next.js App Router, TypeScript, Tailwind CSS and a small custom CSS design system.
- Libre Caslon Display and DM Sans, served locally through Fontsource.
- Shared responsive header, footer, wordmark, buttons, container and section headings.
- Site information in `src/lib/site.ts`.
- Services and pricing link to the dedicated Services page; Our Work links to the dedicated portfolio. About links to the dedicated studio introduction. Contact and quotation links point to the dedicated Contact page.
- No database, CMS, booking or payment integration; no live submissions.
- The concept is explicitly labelled and marked noindex pending owner approval.

## Homepage

The complete homepage includes a fitting hero, trust strip, services, studio introduction,
three-step process, illustrative work gallery, public-review summary, quotation guidance,
native FAQ disclosures and visit information. The business reference details live in
`src/lib/site.ts`; the rating is a December 2026 snapshot, not a live feed.
All imagery is illustrative; obtain owner approval and actual service policies before launch.

## Services

The dedicated `/services` page presents three service categories, garment-specific examples, fitting guidance, quotation steps, FAQs and contact links. The homepage and shared navigation use the same service data and route. Pricing remains assessment-based, not an invented rate card.

## Our Work

The dedicated `/our-work` page pairs illustrative finished-garment photographs with corresponding fitting and repair images, grouped into three craftsmanship categories. Each category links to its relevant service. These are illustrative techniques, not real customer projects or before-and-after photographs.

## About

The dedicated `/about` page introduces the shop, its Soho location, the fitting experience and garment care. It uses illustrative workshop photography and the supplied listing snapshot, without inventing owner biographies, history, credentials or years of experience.

## Contact

The dedicated `/contact` page offers service selection (including preselection from service cards), optional first name and preferred completion date, garment details, native validation, a local enquiry draft and copy action. No message is sent, no information is persisted or collected by a backend, and no appointment is made. The shop phone, map directions, public listing and hours remain available. Actual message delivery and WhatsApp should only be connected with verified business approval.

## Quality assurance

- Production build, ESLint and TypeScript checks pass. All six content routes and the custom not-found page are statically prerendered.
- Chromium browser tests across 320, 360, 390, 480, 768, 1024, 1101, 1280, 1440 and 1920px found no horizontal overflow or failed images on any of the five main pages (Chat 9).
- Automated axe scans at 390px and 1440px reported no violations in the tested WCAG 2.0/2.1/2.2 A/AA and best-practice rules. This is not a full accessibility certification.
- Keyboard skip link, mobile menu, Escape/focus restoration, logo navigation, viewport changes, FAQ disclosures, service preselection, form validation, local draft generation, clipboard and manual-copy fallback were tested. No enquiry POST requests were made.
- Page titles, descriptions, internal links, image alternative text and responsive image markup were checked. The eight source photographs total approximately 1.1 MB; hero images are preloaded and subsequent images lazy-load.
- Vector arrows and stars render independently of font glyph availability; link accessible names match visible labels.

- Final release regression (Chat 10): all six content routes and the branded 404 passed HTTP status, headers, image loading, single-heading, noindex and overflow checks at 320, 390, 768, 1280, 1440 and 1920px. The new privacy and 404 pages passed axe scans at 390px and 1440px. Privacy navigation, contact draft generation without a POST, and recovery from an unknown URL passed.

## Privacy and error pages

The `/privacy` page explains the client-only draft workflow, absence of installed analytics or advertising trackers, potential host request logging and external links. It is the demonstration's privacy information, not the real shop's privacy notice. Its link is in the shared footer. Unknown routes render a branded 404 page with recovery links.

## Deployment readiness

The app is prepared for a Next.js-compatible Node.js host. Use the lockfile with `npm ci --include=dev` during builds, run `npm run build` and use `npm start` on a self-hosted Node server. The application uses Next.js image optimisation and HTTP headers; do not simply upload a static export. There are no required application secrets or database variables for the current demo.

The demo sends `X-Robots-Tag: noindex, nofollow` in addition to the metadata robots directive. It sets MIME sniffing, referrer and unused device-permission restrictions and removes the framework identification header. Noindex is not access control; use a private or password-protected preview if public access is not intended.

### Before publishing or converting the concept into the official site

- [ ] Obtain the shop owner's permission to use the business identity, imagery, listing details and site content.
- [ ] Verify the current services, address, phone, opening hours, listing rating, social link, pricing and turnaround policies.
- [ ] Replace illustrative photos with approved shop photography where appropriate.
- [ ] Agree on the actual enquiry workflow. Connect and test a verified delivery channel only if requested; do not label draft preparation as a confirmed booking.
- [ ] Review the actual hosting and enquiry data practices and publish the appropriate privacy information before collecting customer data.
- [ ] Choose a Next.js-compatible host, configure HTTPS and the approved domain, and verify image optimisation and response headers.
- [ ] Test the deployed site on representative mobile devices and browsers, including Safari and Firefox.
- [ ] Keep noindex enabled for the unofficial concept; only remove both the metadata and HTTP directives when an official launch is authorised. Configure canonical URLs and sitemap for that approved domain.

No deployment or live enquiry integration has been performed.
