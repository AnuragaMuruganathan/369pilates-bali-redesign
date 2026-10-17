export type ClassItem = {
  name: string;
  price: number;
  note?: string;
  /** One short line, e.g. "Full-body sculpt for strength and tone". Hidden when empty. */
  description?: string;
  /** e.g. "50 min". Hidden when empty. */
  duration?: string;
  /** e.g. "All levels". Hidden when empty. */
  level?: string;
};

export type ClassGroup = { title: string; image: { src: string; alt: string; position?: string }; items: ClassItem[] };

// TODO(studio): fill in description, duration and level for each class.
export const classGroups: ClassGroup[] = [
  {
    title: "Group & Beginner",
    image: { src: "/images/studio-windows.jpg", alt: "Rows of reformers in the 369 Pilates studio" },
    items: [
      { name: "Total Tone", price: 250_000, description: "", duration: "", level: "" },
      { name: "Glute & Core", price: 250_000, description: "", duration: "", level: "" },
      { name: "Burn & Boost", price: 250_000, description: "", duration: "", level: "" },
      { name: "Beginner Reformer Class", price: 175_000, description: "", duration: "", level: "" },
    ],
  },
  {
    title: "Private & Duet",
    image: { src: "/images/private-session.jpg", alt: "Client working on the reformer box at 369 Pilates", position: "50% 40%" },
    items: [
      { name: "Private Session 1 on 1", price: 900_000, description: "", duration: "" },
      { name: "Package of 5 Private 1 on 1", price: 4_275_000, note: "5 sessions" },
      { name: "Duet Private", price: 1_100_000, note: "For two", description: "", duration: "" },
      { name: "Package of 5 Duet Private", price: 5_225_000, note: "5 sessions for two" },
    ],
  },
];
