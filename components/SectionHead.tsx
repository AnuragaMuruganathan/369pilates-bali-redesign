import Link from "next/link";
import { ArrowIcon } from "./Icons";

export default function SectionHead({
  title,
  id,
  link,
}: {
  title: string;
  id?: string;
  link?: { href: string; label: string };
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 lg:mb-8">
      <h2 id={id} className="font-display text-4xl leading-none text-olive sm:text-5xl lg:text-[3.5rem]">
        {title}
      </h2>
      {link && (
        <Link
          href={link.href}
          data-hide-float
          className="group inline-flex min-h-11 items-center gap-2 text-base font-semibold text-olive-deep underline decoration-olive/30 underline-offset-4 transition-colors hover:decoration-olive"
        >
          {link.label}
          <ArrowIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
