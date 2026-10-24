import Image from "next/image";
import Link from "next/link";
import { plans } from "@/lib/plans";
import { ArrowIcon } from "./Icons";
import PlanCard from "./PlanCard";
import { pillars } from "./pillars";

// Every single class, private and duet price is in the class menu; this section sells the packs
const packs = plans.filter((p) => p.group === "Reformer Classes" && p.sessions > 1);

export default function ClassPacks() {
  return (
    <section id="pricing" aria-labelledby="packs-title" className="relative overflow-hidden bg-cream px-4 py-12 sm:px-6 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:px-10 lg:py-16 2xl:py-14">
      {/* Studio photo fading in from the top right, its left edge cut by a cream curve */}
      <div className="pointer-events-none absolute right-0 top-0 hidden h-[58%] w-[64%] md:block" aria-hidden="true">
        <Image src="/images/studio-windows.jpg" alt="" fill sizes="64vw" className="object-cover object-[50%_35%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-cream via-cream/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/30 to-transparent" />
        <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 0H8C14 14 22 22 34 27 46 32 52 52 58 100H0Z" className="fill-cream" />
          <path d="M8 0C14 14 22 22 34 27" fill="none" className="stroke-olive/30" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      {/* Olive and sage curves, bottom left */}
      <svg className="pointer-events-none absolute bottom-0 left-0 hidden h-[26%] w-[20%] 2xl:block" viewBox="0 0 400 260" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40C120 60 200 140 260 260H0Z" className="fill-sage/45" />
        <path d="M0 90C90 110 150 180 190 260H0Z" className="fill-olive" />
        <path d="M0 20C150 30 300 120 400 260" fill="none" className="stroke-sage/60" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>

      <div className="relative mx-auto grid w-full max-w-[1440px] gap-10 2xl:grid-cols-[minmax(0,0.8fr)_minmax(0,2.3fr)] 2xl:gap-12">
        <div className="2xl:pt-14">
          <h2 id="packs-title" className="font-display text-4xl font-bold leading-[1.02] text-olive-deep sm:text-5xl 2xl:text-[clamp(2.5rem,3.3vw,3.5rem)]">
            Invest in a <br className="hidden 2xl:block" />
            Stronger, <span className="text-moss">Calmer You</span>
          </h2>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-olive/85">
            Choose a class pack that fits your journey. More movement, more balance, more you.
          </p>
        </div>

        <div className="flex flex-col">
          <Link
            href="/#classes"
            className="group mb-6 inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-olive/40 bg-cream/70 px-5 text-sm font-semibold text-olive-deep backdrop-blur-sm transition-colors hover:bg-olive hover:text-cream sm:self-end"
          >
            All plans & pricing
            <ArrowIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
          <div data-hide-float className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.15fr)_repeat(3,minmax(0,1fr))]">
            {packs.map((plan) => (
              <PlanCard key={plan.name} plan={plan} />
            ))}
          </div>
        </div>
      </div>

      <ul className="relative mx-auto mt-12 grid w-full max-w-[76rem] gap-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-olive/15 lg:mt-12 2xl:mt-10">
        {pillars.map(({ label, note, Icon }) => (
          <li key={label} className="flex items-center gap-4 sm:px-6 lg:gap-5">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-stone/70 text-olive-deep lg:size-16">
              <Icon />
            </span>
            <span>
              <span className="block font-display text-xl font-semibold leading-tight text-olive-deep">{label}</span>
              <span className="mt-1 block text-sm leading-snug text-moss">{note}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
