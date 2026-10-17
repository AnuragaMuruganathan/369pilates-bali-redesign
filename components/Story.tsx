import Image from "next/image";
import Link from "next/link";
import { ArrowIcon, FlowerMark, LeafMark, StarMark } from "./Icons";
import Reveal from "./Reveal";
import { InstructorCard } from "./Trust";

const pillars = [
  { label: "Strength", Icon: LeafMark },
  { label: "Flexibility", Icon: FlowerMark },
  { label: "Mindfulness", Icon: StarMark },
];

export default function Story() {
  return (
    <section id="story" aria-labelledby="story-title" className="bg-olive px-4 py-10 text-cream sm:px-6 lg:px-10 lg:py-12">
      <div className="mx-auto grid max-w-[1440px] items-center gap-8 md:grid-cols-2 lg:gap-16">
        <Reveal className="relative min-h-[380px] rounded-3xl md:min-h-[520px]">
          <Image
            src="/images/session-straps.jpg"
            alt="Client doing leg work in the reformer straps"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover object-[50%_65%]"
          />
        </Reveal>

        <div className="flex flex-col">
          <h2 id="story-title" className="font-display text-4xl leading-none sm:text-5xl lg:text-[3.5rem]">
            Our Story
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-cream/85 lg:text-xl">
            Personalised Pilates that builds strength, flexibility and mindfulness, with expert instructors guiding every
            session toward your wellness goals.
          </p>

          {/* One row per pillar: three columns never leave room for "Mindfulness" at every width */}
          <ul className="mt-8 grid max-w-lg gap-2">
            {pillars.map(({ label, Icon }) => (
              <li key={label} className="flex items-center gap-4 rounded-2xl bg-cream/[0.07] p-3 pr-5 ring-1 ring-cream/10">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-lime text-olive-deep">
                  <Icon className="size-6" />
                </span>
                <span className="font-display text-xl leading-tight">{label}</span>
              </li>
            ))}
          </ul>

          <InstructorCard />

          <Link
            href="/classes"
            className="group mt-8 inline-flex min-h-12 w-fit items-center gap-3 rounded-full border border-cream/40 px-6 font-semibold transition-colors hover:bg-cream hover:text-olive"
          >
            Explore classes
            <ArrowIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
