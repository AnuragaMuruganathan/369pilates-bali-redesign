"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

/** Steps aside while a section that already has booking buttons ([data-hide-float]) passes under it. */
export default function WhatsAppFloat() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const visible = new Set<Element>();
    // Only the bottom strip where the button sits counts, so it stays put beside unrelated sections
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target);
          else visible.delete(e.target);
        }
        setHidden(visible.size > 0);
      },
      { rootMargin: "-85% 0px 0px 0px" },
    );
    // Every page has at least the footer, so the first callback always settles the state
    document.querySelectorAll("[data-hide-float]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      aria-hidden={hidden}
      tabIndex={hidden ? -1 : undefined}
      className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-30 grid size-14 place-items-center rounded-full bg-olive text-lime shadow-[0_8px_24px_rgba(47,59,28,0.35)] transition-[opacity,translate,scale] duration-300 hover:scale-105 active:scale-95 sm:right-6 ${
        hidden ? "pointer-events-none translate-y-4 opacity-0" : "opacity-100"
      }`}
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
