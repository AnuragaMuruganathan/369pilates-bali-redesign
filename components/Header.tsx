"use client";

import Image from "next/image";
import NavLink from "./NavLink";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site, whatsappLink } from "@/lib/site";
import { ArrowIcon, PhoneIcon, PinIcon, SocialIcon, WhatsAppIcon } from "./Icons";

const values = ["Strength", "Flexibility", "Mindfulness"];
const socials = site.socials.filter((s) => s.href);

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = () => {
    setOpen(false);
    toggleRef.current?.focus();
  };

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Everything lives on the home page, so the active link follows the section in view
  const [section, setSection] = useState<string | null>(null);
  useEffect(() => {
    if (pathname !== "/") return;
    const ids = nav.map((item) => item.href.split("#")[1]).filter(Boolean);
    const onScroll = () => {
      let current: string | null = null;
      let best = -Infinity;
      for (const id of ids) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= innerHeight * 0.4 && top > best) {
          best = top;
          current = id;
        }
      }
      setSection(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const isActive = (href: string) => {
    if (pathname !== "/") return false;
    const hash = href.split("#")[1];
    return hash ? section === hash : section === null;
  };

  return (
    <>
      <div className="hidden bg-olive text-cream md:block">
        {/* Padding = the nav card's outer gap + its inner padding, so both bars share edges */}
        <div className="flex h-10 items-center gap-6 pl-12 pr-9 text-sm lg:h-11 lg:gap-10 lg:pl-20 lg:pr-11 lg:text-[15px]">
          <p className="flex items-center gap-2">
            <PinIcon className="size-4 shrink-0" />
            Ungasan, Bali, Indonesia
          </p>
          <span className="hidden h-4 w-px bg-cream/25 lg:block" aria-hidden="true" />
          <ul className="hidden items-center gap-3 lg:flex" aria-label="Our focus">
            {values.map((v, i) => (
              <li key={v} className="flex items-center gap-3">
                {i > 0 && <span className="size-1 rounded-full bg-cream/60" aria-hidden="true" />}
                {v}
              </li>
            ))}
          </ul>

          <div className="ml-auto flex items-center gap-6">
            {socials.length > 0 && (
              <>
                <ul className="flex items-center gap-1">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="grid size-9 place-items-center rounded-full transition-colors hover:text-lime"
                      >
                        <SocialIcon name={s.label} className="size-[18px]" />
                      </a>
                    </li>
                  ))}
                </ul>
                <span className="h-4 w-px bg-cream/25" aria-hidden="true" />
              </>
            )}
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-lime">
              Call/WhatsApp: {site.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Stays at the top of the page and scrolls away with it. The card floats over the first section:
          the negative margin pulls the page up beneath it. */}
      <header className="relative z-40 -mb-[var(--card-h)]">
        <div className="pointer-events-none px-3 pt-2 sm:px-6 md:pt-0">
          <div
            className="pointer-events-auto relative flex h-16 items-center justify-between gap-6 overflow-hidden rounded-2xl bg-cream/95 pl-4 pr-2 shadow-[0_8px_24px_-14px_rgba(47,59,28,0.25)] backdrop-blur-md md:h-[4.5rem] md:pl-6 md:pr-3 lg:pl-14 lg:pr-5"
          >
            <BranchMark className="pointer-events-none absolute -top-2 right-[16.5rem] hidden h-32 w-auto text-olive/[0.07] xl:block" />

            <NavLink href="/" aria-label="369 Pilates Bali home" className="relative flex min-h-11 shrink-0 items-center" onClick={() => setOpen(false)}>
              <Image src="/images/logo.png" alt="369 Pilates" width={1200} height={444} priority sizes="180px" className="h-10 w-auto lg:h-[3.25rem]" />
            </NavLink>

            <nav aria-label="Main" className="relative hidden items-center gap-7 lg:flex xl:gap-12">
              {nav.map((item) => {
                const active = isActive(item.href);
                return (
                  <NavLink
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative py-2 text-base font-semibold transition-colors hover:text-olive-deep after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:origin-left after:rounded-full after:bg-olive after:transition-transform after:duration-300 ${
                      active ? "text-olive-deep after:scale-x-100" : "text-olive/80 after:scale-x-0 hover:after:scale-x-100"
                    }`}
                  >
                    {item.label}
                  </NavLink>
                );
              })}
            </nav>

            <div className="relative flex items-center gap-1">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group hidden min-h-12 items-center gap-3 rounded-full bg-olive pl-5 pr-6 text-base font-medium text-cream shadow-[0_6px_16px_-8px_rgba(47,59,28,0.6)] transition-colors hover:bg-olive-deep sm:inline-flex lg:pl-7 lg:pr-8"
              >
                <WhatsAppIcon className="size-5" />
                Book a Class
                <ArrowIcon className="ml-4 size-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <button
                ref={toggleRef}
                type="button"
                onClick={() => setOpen(true)}
                aria-expanded={open}
                aria-controls="mobile-nav"
                aria-label="Open menu"
                className="grid size-11 cursor-pointer place-items-center lg:hidden"
              >
                <span className="relative block h-3 w-6">
                  <span className="absolute left-0 top-0 h-px w-6 bg-olive" />
                  <span className="absolute bottom-0 left-0 h-px w-6 bg-olive" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-screen menu with its own bar, since the header may have scrolled away */}
      <div
        id="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!open}
        className="fixed inset-0 z-50 flex-col overflow-y-auto overscroll-contain bg-cream px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-6 lg:hidden [&:not([hidden])]:flex"
      >
        {/* Same offsets as the header card, so the logo and button don't jump when the menu opens */}
        <div className="mt-2 flex h-16 shrink-0 items-center justify-between border-b border-olive/15 pl-3 pr-1 sm:pl-4 sm:pr-2 md:mt-0 md:h-[4.5rem] md:pl-6 md:pr-3">
          <NavLink href="/" aria-label="369 Pilates Bali home" className="flex min-h-11 items-center" onClick={() => setOpen(false)}>
            <Image src="/images/logo.png" alt="369 Pilates" width={1200} height={444} sizes="140px" className="h-10 w-auto" />
          </NavLink>
          <button ref={closeRef} type="button" onClick={close} aria-label="Close menu" className="grid size-11 cursor-pointer place-items-center">
            <span className="relative block size-6">
              <span className="absolute left-0 top-1/2 h-px w-6 rotate-45 bg-olive" />
              <span className="absolute left-0 top-1/2 h-px w-6 -rotate-45 bg-olive" />
            </span>
          </button>
        </div>
        <nav aria-label="Mobile" className="flex flex-col">
          {nav.map((item) => {
            const active = isActive(item.href);
            return (
              <NavLink
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`flex items-center justify-between border-b border-olive/15 py-4 font-display text-3xl ${active ? "text-olive-deep" : "text-olive/75"}`}
              >
                {item.label}
                {active && <span className="size-2.5 rounded-full bg-lime ring-1 ring-olive/30" aria-hidden="true" />}
              </NavLink>
            );
          })}
        </nav>
        <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="mt-8 flex min-h-11 items-center gap-2 text-base text-olive">
          <PhoneIcon className="size-5" />
          {site.phone}
        </a>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto flex min-h-14 items-center justify-center gap-2 rounded-full bg-olive text-base font-medium text-cream"
        >
          <WhatsAppIcon className="size-5" />
          Book on WhatsApp
        </a>
      </div>
    </>
  );
}

/* Faint botanical sprig behind the nav, as in the original header */
function BranchMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className={className}>
      <path d="M20 118C40 80 62 48 100 6" />
      <path d="M44 74c-14-4-22-16-22-30 14 4 22 16 22 30Z" />
      <path d="M58 56c-12-6-17-19-15-32 12 6 17 19 15 32Z" />
      <path d="M74 38c-9-7-12-19-8-30 9 7 12 19 8 30Z" />
      <path d="M50 66c13-1 25 6 31 18-13 1-25-6-31-18Z" />
      <path d="M66 46c12-2 23 4 30 14-12 2-23-4-30-14Z" />
    </svg>
  );
}
