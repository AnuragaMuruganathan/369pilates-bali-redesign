export type Plan = {
  name: string;
  price: number;
  sessions: number;
  group: "Reformer Classes" | "Private & Duet";
  includes?: string;
  featured?: boolean;
  /** Photo across the top of the card */
  image?: { src: string; position?: string };
};

export const plans: Plan[] = [
  { name: "Single Visit", price: 250_000, sessions: 1, group: "Reformer Classes", includes: "Total Tone, Glute & Core or Burn & Boost" },
  { name: "Intro Flow 3", price: 600_000, sessions: 3, group: "Reformer Classes", featured: true, image: { src: "/images/private-session.jpg", position: "60% 30%" } },
  { name: "Package of 5", price: 1_150_000, sessions: 5, group: "Reformer Classes", image: { src: "/images/studio-reception.jpg", position: "30% 70%" } },
  { name: "Package of 10", price: 2_200_000, sessions: 10, group: "Reformer Classes", image: { src: "/images/studio-windows.jpg", position: "92% 45%" } },
  { name: "Package of 20", price: 4_200_000, sessions: 20, group: "Reformer Classes", image: { src: "/images/hero-loop-poster.jpg", position: "50% 25%" } },
  { name: "Private Session 1 on 1", price: 900_000, sessions: 1, group: "Private & Duet" },
  { name: "Package of 5 Private 1 on 1", price: 4_275_000, sessions: 5, group: "Private & Duet" },
  { name: "Duet Private", price: 1_100_000, sessions: 1, group: "Private & Duet", includes: "for two" },
  { name: "Package of 5 Duet Private", price: 5_225_000, sessions: 5, group: "Private & Duet", includes: "for two" },
];

/** Percent saved per session against the matching single session (same group, same "includes"). */
export function packSaving(plan: Plan) {
  if (plan.sessions < 2) return 0;
  const single = plans.find((p) => p.sessions === 1 && p.group === plan.group && p.includes === plan.includes)
    ?? plans.find((p) => p.sessions === 1 && p.group === plan.group);
  if (!single) return 0;
  return Math.round((1 - plan.price / plan.sessions / single.price) * 100);
}
