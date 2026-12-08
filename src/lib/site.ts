export const site = {
  name: "Francesco Tailor",
  location: "Soho, London",
  address: "46 Berwick Street, London W1F 8SG",
  description: "Tailoring, alterations and repairs in the heart of Soho.",
  conceptNotice: "Independent website concept — not the official Francesco Tailor website. Illustrative photography.",
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Our work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;
