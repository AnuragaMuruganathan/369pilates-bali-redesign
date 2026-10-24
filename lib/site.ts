export const site = {
  name: "369 Pilates Bali",
  tagline: "Your Pilates Haven in Bali",
  phone: "+62 811 369 168",
  whatsapp: "62811369168",
  email: "369pilatesbali@gmail.com",
  address: ["Jalan Toyaning I, Ungasan", "Kuta Selatan, Badung, Bali 80361"],
  mapQuery: "369 Pilates Bali, Ungasan",
  // Add the studio's real profile URLs here. Empty entries are hidden.
  socials: [
    { label: "Instagram", href: "" },
    { label: "TikTok", href: "" },
    { label: "Facebook", href: "" },
    { label: "YouTube", href: "" },
  ],
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Classes", href: "/#classes" },
  { label: "Plans & Pricing", href: "/#pricing" },
  { label: "Our Story", href: "/#story" },
  { label: "Contact", href: "/#contact" },
] as const;

export const policies = [
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Refund Policy", href: "/refund" },
  { label: "Privacy Policy", href: "/privacy" },
] as const;

export function whatsappLink(item?: string) {
  const text = item
    ? `Hi 369 Pilates Bali, I'd like to book: ${item}`
    : "Hi 369 Pilates Bali, I'd like to book a class.";
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function formatRp(value: number) {
  return `Rp ${value.toLocaleString("id-ID")}`;
}
