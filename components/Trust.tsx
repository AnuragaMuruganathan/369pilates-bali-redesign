import Image from "next/image";
import { googleRating, instructor, testimonial } from "@/lib/trust";

function Stars({ className = "size-4" }: { className?: string }) {
  return (
    <span className="flex" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9L12 3.5Z" />
        </svg>
      ))}
    </span>
  );
}

/** "5.0 on Google · 36 reviews", linking to the listing. */
export function RatingBadge({ tone = "light" }: { tone?: "light" | "dark" }) {
  const text = tone === "light" ? "text-cream" : "text-olive";
  return (
    <a
      href={googleRating.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-11 items-center gap-2 text-sm ${text} underline-offset-4 hover:underline`}
    >
      <span className="text-gold">
        <Stars />
      </span>
      <span>
        <strong className="font-medium tabular-nums">{googleRating.rating.toFixed(1)}</strong> on Google ·{" "}
        <span className="tabular-nums">{googleRating.count}</span> reviews
      </span>
    </a>
  );
}

/** One large client quote. Renders nothing until lib/trust.ts has one. */
export function Testimonial() {
  if (!testimonial.quote) return null;
  return (
    <section aria-label="What clients say" className="bg-pale px-4 pb-12 sm:px-6 lg:px-10 lg:pb-20">
      <figure className="mx-auto flex max-w-[1440px] flex-col items-center rounded-[2rem] bg-cream px-6 py-12 text-center ring-1 ring-olive/10 lg:px-24 lg:py-16">
        <span className="text-gold">
          <Stars className="size-5" />
        </span>
        <blockquote className="mt-4 text-balance font-display text-3xl leading-tight text-olive sm:text-4xl lg:text-5xl">
          “{testimonial.quote}”
        </blockquote>
        <figcaption className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-moss">
          <span className="font-medium text-olive">{testimonial.name}</span>
          <RatingBadge tone="dark" />
        </figcaption>
      </figure>
    </section>
  );
}

/** Instructor panel for Our Story. Renders nothing until lib/trust.ts has one. */
export function InstructorCard({ tone = "light" }: { tone?: "light" | "dark" }) {
  if (!instructor.name || !instructor.photo) return null;
  return (
    <div className="flex items-center gap-4">
      <div className="relative size-16 shrink-0 overflow-hidden rounded-full ring-2 ring-gold">
        <Image src={instructor.photo} alt={instructor.name} fill sizes="64px" className="object-cover" />
      </div>
      <div>
        <p className={`font-display text-2xl leading-tight ${tone === "dark" ? "text-olive-deep" : ""}`}>{instructor.name}</p>
        {instructor.role && <p className={`text-sm ${tone === "dark" ? "text-moss" : "text-cream/80"}`}>{instructor.role}</p>}
      </div>
    </div>
  );
}
