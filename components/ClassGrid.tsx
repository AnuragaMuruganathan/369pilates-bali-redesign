import Image from "next/image";
import { classGroups } from "@/lib/classes";
import { formatRp } from "@/lib/site";
import ClassCard from "./ClassCard";
import { UserIcon, UsersIcon } from "./Icons";

/** Classes as two menu panels: a photo header with a curved olive panel, then a priced list that books on tap. */
export default function ClassGrid() {
  return (
    <div data-hide-float className="grid gap-5 lg:grid-cols-2 lg:gap-6">
      {classGroups.map((group, gi) => {
        const from = Math.min(...group.items.map((i) => i.price));
        const ChipIcon = gi === 0 ? UsersIcon : UserIcon;
        return (
          <section
            key={group.title}
            aria-label={group.title}
            className="flex flex-col overflow-hidden rounded-3xl bg-cream shadow-[0_1px_0_rgba(70,87,42,0.08),0_24px_48px_-28px_rgba(47,59,28,0.35)] ring-1 ring-olive/10"
          >
            <div className="relative h-64 overflow-hidden bg-olive lg:h-56">
              <div className="absolute inset-y-0 right-0 w-[60%]">
                <Image
                  src={group.image.src}
                  alt={group.image.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, 60vw"
                  className="object-cover"
                  style={{ objectPosition: group.image.position }}
                />
              </div>
              {/* Olive panel whose right edge curves into the photo */}
              <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                {/* Phones get a wider panel so the title and chip keep their width */}
                <path d="M0 0H56C66 0 63 40 66 70 68 90 71 100 76 100H0Z" className="fill-olive sm:hidden" />
                <path d="M0 0H44C54 0 51 40 54 70 56 90 59 100 64 100H0Z" className="hidden fill-olive sm:block" />
              </svg>
              <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="absolute -bottom-6 left-[30%] h-32 w-auto text-cream/10">
                <path d="M20 118C40 80 62 48 100 6" />
                <path d="M44 74c-14-4-22-16-22-30 14 4 22 16 22 30Z" />
                <path d="M58 56c-12-6-17-19-15-32 12 6 17 19 15 32Z" />
                <path d="M50 66c13-1 25 6 31 18-13 1-25-6-31-18Z" />
              </svg>

              <div className="relative flex h-full w-[66%] flex-col justify-center gap-3 p-5 text-cream sm:w-[52%] sm:p-7 lg:p-8">
                <h3 className="font-display text-3xl font-bold leading-[0.95] sm:text-4xl xl:text-[2.5rem]">{group.title}</h3>
                <p className="text-sm leading-snug text-cream/85 sm:text-base">{group.blurb}</p>
                <p className="mt-2 inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-full bg-cream px-4 py-2 text-sm font-semibold text-olive-deep">
                  <ChipIcon className="size-[18px] shrink-0" />
                  From <span className="tabular-nums">{formatRp(from)}</span>
                </p>
              </div>
            </div>

            <ul className="flex flex-1 flex-col divide-y divide-olive/10 px-3 py-1 sm:px-5 lg:px-6">
              {group.items.map((item) => (
                <li key={item.name} className="flex-1">
                  <ClassCard item={item} as="h4" />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
