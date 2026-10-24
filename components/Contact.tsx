import Image from "next/image";
import type { ReactNode } from "react";
import { site, whatsappLink } from "@/lib/site";
import { ArrowIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";
import { RatingBadge } from "./Trust";

function Row({ href, icon, label, children, external }: { href: string; icon: ReactNode; label: string; children: ReactNode; external?: boolean }) {
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group flex items-center gap-4 rounded-2xl bg-white/50 px-3 py-1.5 ring-1 ring-olive/10 transition-colors hover:bg-white hover:ring-olive/25"
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-olive-deep text-cream">{icon}</span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm text-moss">{label}</span>
          <span className="block break-words leading-snug text-olive-deep">{children}</span>
        </span>
        <ArrowIcon className="mr-2 size-4 shrink-0 text-olive transition-transform duration-200 group-hover:translate-x-1" />
      </a>
    </li>
  );
}

// Faint blurred leaf, for the soft-focus foliage at the edges
function BlurLeaf({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 200 320" fill="currentColor" aria-hidden="true" className={`pointer-events-none absolute hidden blur-[3px] lg:block ${className}`}>
      <path d="M150 10c-40 40-58 100-46 170 44-34 64-96 46-170Z" />
      <path d="M120 120c-56 6-96 44-110 104 54-4 96-44 110-104Z" />
      <path d="M160 170c-28 34-34 84-14 140 32-34 38-84 14-140Z" />
    </svg>
  );
}

/**
 * Details on the left, two studio photos in the middle (from xl), the map on the right.
 * From lg it takes the screen height left over by the footer, so jumping here shows both together.
 */
export default function Contact() {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=15&output=embed`;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      data-hide-float
      className="relative flex flex-col justify-center overflow-hidden bg-cream px-4 py-10 text-olive-deep sm:px-6 lg:min-h-[calc(100svh-var(--footer-h))] lg:px-10 lg:py-5"
    >
      {/* Olive shapes behind the photos and map */}
      <svg className="pointer-events-none absolute inset-0 hidden size-full lg:block" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true">
        <path d="M360 0H700C640 60 620 140 660 230 700 320 640 380 560 400H470C540 330 520 250 470 170 420 90 400 40 360 0Z" className="fill-olive" />
        <path d="M1000 210C930 230 880 300 860 400H1000Z" className="fill-olive" />
        <path d="M760 0H1000V90C930 40 840 30 760 0Z" className="fill-pale/70" />
      </svg>
      <BlurLeaf className="-left-10 -top-8 h-56 w-auto rotate-[30deg] text-olive/25" />
      <BlurLeaf className="-bottom-16 left-[2%] h-56 w-auto -rotate-12 text-olive/20" />
      <BlurLeaf className="-bottom-10 right-[34%] h-40 w-auto rotate-[200deg] text-olive/30" />

      <div className="relative mx-auto grid w-full max-w-[1440px] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.55fr)_minmax(0,1fr)] xl:gap-8">
        <div className="flex flex-col justify-center">
          <h2 id="contact-title" className="font-display text-4xl font-bold leading-none sm:text-5xl xl:text-[clamp(2.5rem,3vw,3.25rem)]">
            Come Move <span className="text-moss">With Us</span>
          </h2>
          <p className="mt-3 text-lg text-olive/85">A calm, welcoming reformer studio in Ungasan, Bali.</p>
          <div className="mt-1">
            <RatingBadge tone="dark" />
          </div>

          <ul className="mt-2 grid gap-2">
            <Row href={mapLink} external icon={<PinIcon className="size-5" />} label="Address">
              {site.address[0]}, {site.address[1]}
            </Row>
            <Row href={`tel:${site.phone.replace(/\s/g, "")}`} icon={<PhoneIcon className="size-5" />} label="Phone">
              {site.phone}
            </Row>
            <Row href={`mailto:${site.email}`} icon={<MailIcon className="size-5" />} label="Email">
              {site.email}
            </Row>
          </ul>

          <div className="mt-3 flex flex-wrap gap-3">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-lime pl-6 pr-7 font-semibold text-olive-deep shadow-[0_10px_24px_-12px_rgba(70,87,42,0.55)] transition-colors hover:bg-olive hover:text-cream"
            >
              <WhatsAppIcon className="size-5" />
              Book on WhatsApp
              <ArrowIcon className="ml-1 size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <a
              href={mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-12 items-center gap-3 rounded-full border border-olive/40 px-6 font-semibold transition-colors hover:bg-olive hover:text-cream"
            >
              <PinIcon className="size-5" />
              Get directions
              <ArrowIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* Two studio photos; the lower one curves away at the bottom left for the signature */}
        <div className="relative hidden min-h-[360px] flex-col gap-3 xl:flex">
          <div className="relative flex-[1.35] overflow-hidden rounded-[2rem] ring-4 ring-cream">
            <Image src="/images/studio-reception.jpg" alt="" fill sizes="16vw" className="object-cover object-[30%_50%]" />
          </div>
          <div className="relative flex-1">
            <Image src="/images/studio-windows.jpg" alt="" fill sizes="16vw" className="rounded-[2rem] object-cover object-[80%_50%] [clip-path:url(#contact-photo-curve)]" />
            <svg className="absolute size-0" aria-hidden="true">
              <clipPath id="contact-photo-curve" clipPathUnits="objectBoundingBox">
                <path d="M0 0H1V1H0.78C0.48 1 0.4 0.56 0 0.56Z" />
              </clipPath>
            </svg>
            <p className="absolute -bottom-1 left-0 -rotate-6 font-script text-[1.75rem] leading-[0.85] text-moss/80" aria-hidden="true">
              Same space
              <span className="block pl-6">stronger you</span>
            </p>
          </div>
        </div>

        <div className="relative min-h-[300px] overflow-hidden rounded-3xl bg-stone shadow-[0_24px_48px_-24px_rgba(47,59,28,0.45)] ring-4 ring-cream">
          {/* Shown until the map loads, or if it is blocked */}
          <a
            href={mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-olive"
          >
            <PinIcon className="size-7" />
            <span className="font-medium underline">Open in Google Maps</span>
          </a>
          <iframe
            title="Map to 369 Pilates Bali"
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0 grayscale-[0.2] sepia-[0.1]"
          />
        </div>
      </div>
    </section>
  );
}
