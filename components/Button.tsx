import Link from "next/link";
import type { ReactNode } from "react";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

const styles = {
  lime: "bg-lime text-olive-deep hover:bg-olive hover:text-cream",
  olive: "bg-olive text-cream hover:bg-olive-deep",
  outline: "border border-current hover:bg-cream hover:text-olive",
};

type Variant = keyof typeof styles;

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium tracking-wide transition-colors duration-200 cursor-pointer active:translate-y-px";

export function ButtonLink({
  href,
  children,
  variant = "lime",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const cls = `${base} ${styles[variant]} ${className}`;
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/** Every booking opens WhatsApp, so every booking button carries its icon. */
export function BookButton({
  item,
  label = "Book",
  variant = "lime",
  className = "",
}: {
  item?: string;
  label?: string;
  variant?: Variant;
  className?: string;
}) {
  return (
    <ButtonLink href={whatsappLink(item)} variant={variant} className={className}>
      <WhatsAppIcon className="size-4 shrink-0" />
      <span>{label}</span>
      {item && <span className="sr-only"> {item} on WhatsApp</span>}
    </ButtonLink>
  );
}
