import Image from "next/image";
import type { ClassItem } from "@/lib/classes";
import { formatRp, whatsappLink } from "@/lib/site";
import { ArrowIcon } from "./Icons";

/** One priced line in a class menu; the whole row opens a WhatsApp booking. */
export default function ClassCard({ item, as: Title = "h3" }: { item: ClassItem; as?: "h3" | "h4" }) {
  const meta = [item.duration, item.level, item.note].filter(Boolean).join(" · ");
  const price = formatRp(item.price);

  return (
    <a
      href={whatsappLink(item.name)}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full min-h-20 items-center gap-4 rounded-2xl px-2 py-2.5 transition-colors duration-200 hover:bg-pale/50 sm:gap-5 sm:px-3"
    >
      {item.image && (
        <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl sm:h-16 sm:w-28">
          <Image
            src={item.image.src}
            alt=""
            fill
            sizes="128px"
            className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
            style={{ objectPosition: item.image.position }}
          />
        </div>
      )}

      <div className="min-w-0 flex-1">
        <Title className="font-display text-lg font-semibold leading-tight text-olive-deep sm:text-xl">{item.name}</Title>
        {meta && <p className="mt-1 text-sm text-moss">{meta}</p>}
        {item.description && <p className="mt-1 text-sm leading-snug text-moss">{item.description}</p>}
        {/* Phones: the price sits under the name so the name keeps its width */}
        <p className="mt-1 text-base font-semibold tabular-nums text-olive-deep sm:hidden">{price}</p>
      </div>

      <p className="hidden shrink-0 text-right text-lg font-semibold tabular-nums text-olive-deep sm:block">{price}</p>

      <span
        className="grid size-11 shrink-0 place-items-center rounded-full bg-pale text-olive-deep transition-colors duration-200 group-hover:bg-lime"
        aria-hidden="true"
      >
        <ArrowIcon className="size-[18px] transition-transform duration-200 group-hover:translate-x-0.5" />
      </span>
      <span className="sr-only">Book {item.name} on WhatsApp</span>
    </a>
  );
}
