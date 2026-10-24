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
  /** Small photo at the start of the row */
  image?: { src: string; position?: string };
};

export type ClassGroup = {
  title: string;
  /** One short line under the title */
  blurb: string;
  image: { src: string; alt: string; position?: string };
  items: ClassItem[];
};

// TODO(studio): fill in description, duration and level for each class.
export const classGroups: ClassGroup[] = [
  {
    title: "Group & Beginner",
    blurb: "A supportive space to build a strong foundation.",
    image: { src: "/images/studio-windows.jpg", alt: "Rows of reformers in the 369 Pilates studio" },
    items: [
      { name: "Total Tone", price: 250_000, description: "", duration: "", level: "", image: { src: "/images/session-straps.jpg", position: "40% 72%" } },
      { name: "Glute & Core", price: 250_000, description: "", duration: "", level: "", image: { src: "/images/session-bend.jpg", position: "50% 45%" } },
      { name: "Burn & Boost", price: 250_000, description: "", duration: "", level: "", image: { src: "/images/session-standing.jpg", position: "50% 28%" } },
      { name: "Beginner Reformer Class", price: 175_000, description: "", duration: "", level: "", image: { src: "/images/studio-reception.jpg", position: "35% 70%" } },
    ],
  },
  {
    title: "Private & Duet",
    blurb: "Personal attention for deeper progress.",
    image: { src: "/images/private-session.jpg", alt: "Client working on the reformer box at 369 Pilates", position: "50% 40%" },
    items: [
      { name: "Private Session 1 on 1", price: 900_000, description: "", duration: "", image: { src: "/images/video-poster.jpg", position: "50% 62%" } },
      { name: "Package of 5 Private 1 on 1", price: 4_275_000, note: "5 sessions", image: { src: "/images/video-poster.jpg", position: "50% 62%" } },
      { name: "Duet Private", price: 1_100_000, note: "For two", description: "", duration: "", image: { src: "/images/hero-loop-poster.jpg", position: "50% 45%" } },
      { name: "Package of 5 Duet Private", price: 5_225_000, note: "5 sessions for two", image: { src: "/images/hero-loop-poster.jpg", position: "50% 45%" } },
    ],
  },
];
