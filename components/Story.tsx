import Image from "next/image";
import Link from "next/link";
import { stats } from "@/lib/trust";
import { ArrowIcon } from "./Icons";
import { pillars } from "./pillars";
import { InstructorCard } from "./Trust";

/**
 * Photo collage on the left, story on the right, an olive wave along the bottom.
 * From xl the collage spreads across the section behind a curved cream panel; below xl it stacks above the text.
 */
export default function Story() {
  return (
    <section id="story" aria-label="Our Story" className="relative overflow-hidden bg-cream text-olive-deep">
      <div className="relative h-[440px] sm:h-[540px] xl:absolute xl:inset-0 xl:h-auto">
        <div className="absolute inset-0 md:right-[34%] xl:right-[40%]">
          <Image
            src="/images/session-straps.jpg"
            alt="Client doing leg work in the reformer straps"
            fill
            sizes="(min-width: 1280px) 60vw, (min-width: 768px) 66vw, 100vw"
            className="object-cover object-[50%_83%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-black/5 to-transparent" aria-hidden="true" />
        </div>

        {/* Olive crescent and the cream panel's curved edge */}
        <svg className="absolute inset-0 hidden size-full xl:block" viewBox="0 0 1672 941" preserveAspectRatio="none" aria-hidden="true">
          <path d="M690 0H1010C910 130 900 300 935 470 880 290 800 110 690 0Z" className="fill-olive" />
          <path d="M1010 0C910 130 900 300 935 470 965 640 905 780 780 941H1672V0Z" className="fill-cream" />
          <path d="M700 0C805 105 885 280 935 470" fill="none" className="stroke-cream/40" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>

        <div className="absolute inset-y-[8%] right-[6%] hidden w-[24%] flex-col gap-5 md:flex xl:bottom-[17%] xl:left-[43%] xl:right-auto xl:top-[13%] xl:w-[13%] xl:gap-[6%]">
          <div className="relative flex-1 overflow-hidden rounded-b-[2rem] rounded-t-full ring-4 ring-cream">
            <Image src="/images/studio-reception.jpg" alt="" fill sizes="(min-width: 1280px) 13vw, 24vw" className="object-cover object-[55%_50%]" />
          </div>
          <div className="relative flex-1 overflow-hidden rounded-b-full rounded-t-[2rem] ring-4 ring-cream">
            <Image src="/images/studio-windows.jpg" alt="" fill sizes="(min-width: 1280px) 13vw, 24vw" className="object-cover object-[88%_60%]" />
          </div>
        </div>

      </div>

      <div className="relative px-4 pb-12 pt-12 sm:px-6 lg:px-10 xl:ml-[59%] xl:mr-[6%] xl:flex xl:min-h-[clamp(680px,min(56vw,100svh),900px)] xl:flex-col xl:justify-center xl:pb-[9%] xl:pl-[1%] xl:pr-0 xl:pt-[4%]">
        <h2 className="font-display text-[2.5rem] font-bold leading-[0.98] sm:text-6xl xl:text-[clamp(2.75rem,3.4vw,4rem)]">
          Movement that builds <span className="text-moss">stronger, calmer, happier you.</span>
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-olive/85">
          Personalised Pilates that builds strength, flexibility and mindfulness, with expert instructors guiding every session
          toward your wellness goals.
        </p>

        <ul className="mt-8 grid gap-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-olive/15">
          {pillars.map(({ label, note, Icon }) => (
            <li key={label} className="flex items-center gap-4 sm:block sm:px-5 sm:first:pl-0">
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-stone/70 text-olive-deep">
                <Icon />
              </span>
              <span>
                <span className="block font-display text-xl font-semibold leading-tight sm:mt-4">{label}</span>
                <span className="mt-1 block text-sm leading-snug text-moss">{note}</span>
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
          <Link
            href="/#classes"
            className="group inline-flex min-h-14 items-center gap-3 rounded-full bg-lime px-8 font-semibold text-olive-deep shadow-[0_10px_24px_-12px_rgba(70,87,42,0.55)] transition-colors hover:bg-olive hover:text-cream"
          >
            Explore classes
            <ArrowIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
          {stats.length > 0 && (
            <dl className="flex divide-x divide-olive/15">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse px-6 first:pl-0">
                  <dt className="text-sm text-moss">{s.label}</dt>
                  <dd className="font-display text-3xl font-bold leading-none">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <InstructorCard tone="dark" />
        </div>
      </div>

      {/* Faint leaves, top right */}
      <svg viewBox="0 0 200 320" fill="currentColor" aria-hidden="true" className="pointer-events-none absolute -right-8 -top-10 hidden h-[48%] w-auto rotate-12 text-sage/30 xl:block">
        <path d="M150 10c-40 40-58 100-46 170 44-34 64-96 46-170Z" />
        <path d="M120 120c-56 6-96 44-110 104 54-4 96-44 110-104Z" />
        <path d="M160 170c-28 34-34 84-14 140 32-34 38-84 14-140Z" />
        <path d="M104 180c6 46-4 92-30 138" fill="none" stroke="currentColor" strokeWidth="3" />
      </svg>

      {/* Olive wave along the bottom */}
      <div className="relative xl:absolute xl:inset-x-0 xl:bottom-0" aria-hidden="true">
        <svg viewBox="0 0 1672 160" preserveAspectRatio="none" className="block h-16 w-full sm:h-20 xl:h-[clamp(96px,8.5vw,150px)]">
          <path d="M0 70C280 20 560 125 860 82 1160 40 1400 100 1672 10V160H0Z" className="fill-olive" />
          <path d="M0 58C280 8 560 113 860 70 1160 28 1400 88 1672-2" fill="none" className="stroke-sage/50" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
    </section>
  );
}
