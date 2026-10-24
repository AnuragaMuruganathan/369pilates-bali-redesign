import Link from "next/link";
import ClassGrid from "./ClassGrid";
import { ArrowIcon } from "./Icons";
import Schedule from "./Schedule";

export default function Classes() {
  return (
    <section id="classes" aria-labelledby="classes-title" className="relative overflow-hidden bg-pale/35 px-4 py-12 sm:px-6 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:px-10 lg:py-8">
      {/* Soft cream curve and a leafy branch, top right */}
      <svg className="pointer-events-none absolute right-0 top-0 hidden h-72 w-[46%] md:block" viewBox="0 0 600 300" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0H600V300C520 300 470 230 380 220 260 205 150 230 90 160 40 100 30 40 0 0Z" className="fill-cream/80" />
      </svg>
      <svg viewBox="0 0 200 320" fill="currentColor" aria-hidden="true" className="pointer-events-none absolute -right-6 -top-10 hidden h-64 w-auto -rotate-[30deg] text-olive/80 md:block">
        <path d="M150 10c-40 40-58 100-46 170 44-34 64-96 46-170Z" />
        <path d="M120 120c-56 6-96 44-110 104 54-4 96-44 110-104Z" />
        <path d="M160 170c-28 34-34 84-14 140 32-34 38-84 14-140Z" />
        <path d="M104 180c6 46-4 92-30 138" fill="none" stroke="currentColor" strokeWidth="3" />
      </svg>

      <div className="relative mx-auto w-full max-w-[1440px]">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div>
            <h2 id="classes-title" className="font-display text-4xl font-bold leading-none text-olive-deep sm:text-5xl">
              Find Your <span className="text-moss">Perfect Class</span>
            </h2>
            <p className="mt-3 max-w-3xl text-lg leading-relaxed text-olive/85">
              From your first reformer class to one-on-one sessions. Book any class on WhatsApp.
            </p>
          </div>

          <Link
            href="/#pricing"
            className="group relative inline-flex min-h-11 items-center gap-2 rounded-full border border-olive/40 bg-cream/70 px-5 text-sm font-semibold text-olive-deep backdrop-blur-sm transition-colors hover:bg-olive hover:text-cream"
          >
            All plans & pricing
            <ArrowIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <ClassGrid />
        <Schedule />
      </div>
    </section>
  );
}
