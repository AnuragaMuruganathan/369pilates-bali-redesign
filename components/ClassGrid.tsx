import Image from "next/image";
import { classGroups } from "@/lib/classes";
import { formatRp } from "@/lib/site";
import ClassCard from "./ClassCard";
import Reveal from "./Reveal";

/** Classes as two menu panels: a photo header per group, then a priced list that books on tap. */
export default function ClassGrid({ level = 3 }: { level?: 2 | 3 }) {
  const GroupTitle = level === 2 ? "h2" : "h3";
  const cardTitle = level === 2 ? "h3" : "h4";

  return (
    <div data-hide-float className="grid gap-5 lg:grid-cols-2 lg:gap-6">
      {classGroups.map((group) => {
        const from = Math.min(...group.items.map((i) => i.price));
        return (
          <section
            key={group.title}
            aria-label={group.title}
            className="flex flex-col overflow-hidden rounded-3xl bg-cream shadow-[0_1px_0_rgba(70,87,42,0.08),0_24px_48px_-28px_rgba(47,59,28,0.35)] ring-1 ring-olive/10"
          >
            <Reveal className="relative h-48 sm:h-56 lg:h-64">
              <Image src={group.image.src} alt={group.image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" style={{ objectPosition: group.image.position }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-x-4 gap-y-3 p-5 text-cream sm:p-6 lg:p-8">
                <GroupTitle className="font-display text-[1.75rem] leading-none sm:text-3xl lg:text-[2.5rem]">{group.title}</GroupTitle>
                <p className="shrink-0 rounded-full border border-cream/40 bg-black/30 px-3.5 py-1.5 text-sm backdrop-blur-sm">
                  From <span className="font-semibold tabular-nums">{formatRp(from)}</span>
                </p>
              </div>
            </Reveal>

            <ul className="flex flex-1 flex-col divide-y divide-olive/10 px-2 py-2 sm:px-3 lg:px-4">
              {group.items.map((item) => (
                <li key={item.name} className="flex-1">
                  <ClassCard item={item} as={cardTitle} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
