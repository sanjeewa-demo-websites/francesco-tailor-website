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
- Services and pricing link to the dedicated Services page; Our Work links to the dedicated portfolio. About and Contact still use homepage section anchors until their pages are built.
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

## Next

Build the About page. Full browser-based visual and interaction checks remain part of the final quality assurance stage.
