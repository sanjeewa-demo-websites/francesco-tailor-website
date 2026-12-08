# Francesco Tailor — website concept

An independent, unofficial website concept for a Soho tailoring studio. This is a design demonstration, not a commissioned or official site.

## Development

```sh
npm ci --include=dev
npm run dev
npm run lint
npm run build
```

Open http://localhost:3000.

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

## Next

Full website quality assurance: browser-based visual, responsive, accessibility, navigation and interaction checks.
