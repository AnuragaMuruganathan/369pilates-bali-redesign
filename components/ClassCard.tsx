import type { ClassItem } from "@/lib/classes";
import { formatRp, whatsappLink } from "@/lib/site";
import { ArrowIcon } from "./Icons";

/** One priced line in a class menu; the whole row opens a WhatsApp booking. */
export default function ClassCard({ item, as: Title = "h3" }: { item: ClassItem; as?: "h3" | "h4" }) {
  const meta = [item.duration, item.level, item.note].filter(Boolean).join(" · ");

  return (
    <a
      href={whatsappLink(item.name)}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full min-h-20 items-center gap-4 rounded-2xl px-3 py-4 transition-colors duration-200 hover:bg-pale/60 sm:px-4"
    >
      <div className="min-w-0 flex-1 sm:flex-initial">
        <Title className="font-display text-lg leading-tight text-olive-deep sm:text-xl">{item.name}</Title>
        {meta && <p className="mt-0.5 text-sm text-moss">{meta}</p>}
        {item.description && <p className="mt-1 text-sm leading-snug text-olive">{item.description}</p>}
      </div>

      <span className="hidden h-px min-w-8 flex-1 border-t border-dotted border-olive/30 sm:block" aria-hidden="true" />

      <p className="shrink-0 text-right text-base font-semibold tabular-nums text-olive-deep sm:text-lg">{formatRp(item.price)}</p>

      {/* Quiet until hovered: the row is the button, so eight loud circles aren't needed */}
      <span
        className="grid size-11 shrink-0 place-items-center rounded-full text-olive ring-1 ring-olive/20 transition-colors duration-200 group-hover:bg-lime group-hover:text-olive-deep group-hover:ring-lime"
        aria-hidden="true"
      >
        <ArrowIcon className="size-[18px] transition-transform duration-200 group-hover:translate-x-0.5" />
      </span>
      <span className="sr-only">Book {item.name} on WhatsApp</span>
    </a>
  );
}
