"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

// A link to the page you're already on does nothing in Next, so scroll back to the top instead
export default function NavLink({ href, onClick, ...props }: ComponentProps<typeof Link> & { href: string }) {
  const pathname = usePathname();

  return (
    <Link
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (href === pathname) {
          e.preventDefault();
          window.scrollTo({ top: 0 });
        }
      }}
      {...props}
    />
  );
}
