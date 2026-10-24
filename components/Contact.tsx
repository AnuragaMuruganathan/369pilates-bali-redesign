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
        className="group flex items-center gap-4 rounded-2xl px-3 py-1.5 transition-colors hover:bg-cream/[0.07]"
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-cream/10 text-lime ring-1 ring-cream/15">{icon}</span>
        <span className="min-w-0">
          <span className="block text-sm text-cream/75">{label}</span>
          <span className="mt-0.5 block break-words">{children}</span>
        </span>
      </a>
    </li>
  );
}

export default function Contact() {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=15&output=embed`;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;

  return (
    <section id="contact" aria-labelledby="contact-title" data-hide-float className="bg-olive px-4 py-10 text-cream sm:px-6 lg:px-10 lg:py-8">
      <div className="mx-auto grid max-w-[1440px] items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col">
          <h2 id="contact-title" className="font-display text-4xl leading-none sm:text-5xl lg:text-[3.5rem]">
            Visit the Studio
          </h2>
          <div className="mt-2">
            <RatingBadge />
          </div>

          <ul className="-mx-3 mt-3 grid">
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

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-lime pl-6 pr-7 font-semibold text-olive-deep transition-colors hover:bg-cream"
            >
              <WhatsAppIcon className="size-5" />
              Book on WhatsApp
              <ArrowIcon className="ml-1 size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <a
              href={mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-12 items-center gap-3 rounded-full border border-cream/40 px-6 font-semibold transition-colors hover:bg-cream hover:text-olive"
            >
              Get directions
              <ArrowIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        <div className="relative min-h-[300px] overflow-hidden rounded-3xl bg-stone lg:h-[clamp(320px,calc(100svh-25rem),420px)] lg:min-h-0">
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
            className="absolute inset-0 size-full border-0 grayscale-[0.35] sepia-[0.15]"
          />
        </div>
      </div>
    </section>
  );
}
