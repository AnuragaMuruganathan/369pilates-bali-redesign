import Image from "next/image";
import NavLink from "./NavLink";
import type { ReactNode } from "react";
import { nav, policies, site, whatsappLink } from "@/lib/site";
import { PinIcon, SocialIcon, WhatsAppIcon } from "./Icons";
import NewsletterForm from "./NewsletterForm";

async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

function ColumnTitle({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 font-display text-xl text-olive">{children}</p>
  );
}

const linkCls = "flex min-h-10 w-fit items-center whitespace-nowrap text-base font-medium lg:min-h-8 text-olive-deep transition-colors hover:text-olive";

// Shared by both footer rows so their left and right edges line up
const rowPad = "px-5 sm:px-8 lg:px-14 xl:pl-[21%] xl:pr-24";

export default function Footer() {
  const socials = [
    ...site.socials.filter((s) => s.href).map((s) => ({ label: s.label, href: s.href, icon: <SocialIcon name={s.label} className="size-5" /> })),
    { label: "WhatsApp", href: whatsappLink(), icon: <WhatsAppIcon className="size-5" /> },
  ];

  return (
    <footer data-hide-float>
      <div className="relative overflow-hidden bg-[#efeee3] text-olive-deep">
        {/* Studio photo with a curved edge, as in the original footer */}
        <div className="absolute inset-y-0 left-0 hidden w-[23%] xl:block" aria-hidden="true">
          <Image
            src="/images/studio-reception.jpg"
            alt=""
            fill
            sizes="25vw"
            className="object-cover object-[20%_50%] [clip-path:url(#footer-curve)]"
          />
          <svg className="absolute inset-0 size-full" viewBox="0 0 1 1" preserveAspectRatio="none">
            <defs>
              <clipPath id="footer-curve" clipPathUnits="objectBoundingBox">
                <path d="M0 0H0.1C0.62 0.12 0.5 0.72 1 1H0Z" />
              </clipPath>
            </defs>
            <path d="M0.1 0C0.62 0.12 0.5 0.72 1 1" fill="none" stroke="#fffdf6" strokeOpacity="0.85" strokeWidth="6" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>

        {/* Faint leaves on the right */}
        <svg
          viewBox="0 0 200 320"
          fill="currentColor"
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 top-6 hidden h-[110%] w-auto text-olive/[0.07] lg:block"
        >
          <path d="M150 10c-40 40-58 100-46 170 44-34 64-96 46-170Z" />
          <path d="M120 120c-56 6-96 44-110 104 54-4 96-44 110-104Z" />
          <path d="M160 170c-28 34-34 84-14 140 32-34 38-84 14-140Z" />
          <path d="M104 180c6 46-4 92-30 138" fill="none" stroke="currentColor" strokeWidth="3" />
        </svg>

        <div className={`relative grid grid-cols-2 gap-x-6 gap-y-10 py-10 lg:grid-cols-[1.35fr_0.85fr_1fr_1.45fr] lg:gap-0 lg:py-[46px] ${rowPad}`}>
          <div className="col-span-2 lg:col-span-1 lg:pr-10">
            <Image src="/images/logo.png" alt="369 Pilates" width={1200} height={444} sizes="200px" className="h-14 w-auto" />
            <span className="mb-5 mt-3 block h-0.5 w-12 bg-sage" aria-hidden="true" />
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-3 text-[15px] font-semibold leading-relaxed transition-colors hover:text-olive"
            >
              <PinIcon className="mt-1 size-5 shrink-0 fill-olive-deep text-[#efeee3]" />
              <span>
                {site.address[0]},
                <br />
                {site.address[1]}
              </span>
            </a>
            {/* WhatsApp alone reads as a stray dot; show the row once the studio's profiles are in lib/site.ts */}
            {socials.length > 1 && (
            <ul className="mt-5 flex gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid size-12 place-items-center rounded-full bg-[#e3e2d4] text-olive-deep transition-colors hover:bg-olive hover:text-cream"
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
            )}
          </div>

          <nav aria-label="Footer" className="lg:border-l lg:border-olive/15 lg:px-8 xl:px-10">
            <ColumnTitle>Explore</ColumnTitle>
            {nav.map((item) => (
              <NavLink key={item.href} href={item.href} className={linkCls}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="lg:border-l lg:border-olive/15 lg:px-8 xl:px-10">
            <ColumnTitle>Support</ColumnTitle>
            {policies.map((item) => (
              <NavLink key={item.href} href={item.href} className={linkCls}>
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="col-span-2 lg:col-span-1 lg:border-l lg:border-olive/15 lg:pl-10">
            <ColumnTitle>Stay Connected</ColumnTitle>
            <p className="max-w-sm text-base font-semibold leading-relaxed text-olive">Get updates on new classes, wellness tips and special offers.</p>
            <NewsletterForm />
          </div>
        </div>
      </div>

      <div className="bg-olive text-cream">
        <div className={`flex flex-col items-center justify-between gap-2 py-3 text-center sm:flex-row sm:text-left ${rowPad}`}>
          <p className="text-sm text-cream/90">
            © <Year /> <span translate="no">369 Pilates Bali</span>. All rights reserved.
          </p>
          <p className="flex items-center gap-3 whitespace-nowrap text-[11px] uppercase tracking-[0.2em] sm:gap-4 sm:text-xs sm:tracking-[0.3em] text-cream/90 sm:border-l sm:border-cream/25 sm:pl-12">
            Move <span aria-hidden="true">•</span> Strengthen <span aria-hidden="true">•</span> Feel Better
          </p>
        </div>
      </div>
    </footer>
  );
}
