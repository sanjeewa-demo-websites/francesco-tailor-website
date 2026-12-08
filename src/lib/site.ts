export const site = {
  name: "Francesco Tailor",
  location: "Soho, London",
  address: "46 Berwick Street, London W1F 8SG",
  phone: "+44 7380 800023",
  phoneHref: "tel:+447380800023",
  hours: [
    { days: "Monday – Saturday", times: "10 am – 7 pm" },
    { days: "Sunday", times: "Closed" },
  ],
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Francesco+Tailor+46+Berwick+Street+London&query_place_id=ChIJj5inGUkFdkgRnEqTzJVlYzg",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=46+Berwick+Street+London+W1F+8SG",
  instagramUrl: "https://www.instagram.com/francescotailor/",
  rating: "5.0",
  reviewCount: 568,
  referenceDate: "December 2026",
  conceptNotice: "Independent website concept — not the official Francesco Tailor website. Illustrative photography.",
  description: "Tailoring, alterations and repairs in the heart of Soho.",
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/services#pricing" },
  { label: "Our work", href: "/our-work" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;
