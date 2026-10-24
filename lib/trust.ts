import { site } from "./site";

// From the studio's Google Maps listing on 17 Oct 2026. Update when it changes.
export const googleRating = {
  rating: 5.0,
  count: 36,
  url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`,
};

// TODO(studio): paste one real review (with the client's permission). Hidden while empty.
export const testimonial: { quote: string; name: string } = {
  quote: "",
  name: "",
};

// TODO(studio): real figures only, e.g. { value: "500+", label: "Happy clients" }. Hidden while empty.
export const stats: { value: string; label: string }[] = [];

// TODO(studio): add the instructor's name, a short role line, and put the photo in public/images/. Hidden while empty.
export const instructor: { name: string; role: string; photo: string } = {
  name: "",
  role: "",
  photo: "",
};
