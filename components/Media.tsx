import Image from "next/image";
import { pillars } from "./pillars";
import StudioVideo from "./StudioVideo";

const stills = [
  { src: "/images/session-standing.jpg", alt: "Standing arm work with light weights on the reformer", position: "50% 30%" },
  { src: "/images/session-bend.jpg", alt: "Standing forward bend with a handle on the reformer", position: "50% 35%" },
];

export default function Media() {
  return (
    <section aria-labelledby="media-title" className="relative overflow-hidden bg-cream px-4 py-12 sm:px-6 lg:px-10 lg:py-8">
      {/* Olive curve on the left edge, sage washes bottom right, a thin arc and leaves top right */}
      <svg className="pointer-events-none absolute inset-0 hidden size-full lg:block" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40C40 70 60 110 50 150 40 190 50 220 0 240Z" className="fill-olive" />
        <path d="M0 0H150C110 30 70 50 0 60Z" className="fill-pale/70" />
        <path d="M1000 260C930 280 860 340 820 400H1000Z" className="fill-pale/80" />
        <path d="M1000 320C960 340 930 370 915 400H1000Z" className="fill-sage/30" />
      </svg>
      <svg viewBox="0 0 200 200" fill="none" aria-hidden="true" className="pointer-events-none absolute right-[5%] top-4 hidden h-60 w-auto text-olive/30 xl:block">
        <path d="M14 140A90 90 0 0 1 186 70" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <circle cx="22" cy="104" r="4" className="fill-sage/60" />
      </svg>
      <svg viewBox="0 0 200 320" fill="currentColor" aria-hidden="true" className="pointer-events-none absolute -right-10 -top-6 hidden h-72 w-auto -rotate-[40deg] text-sage/40 lg:block">
        <path d="M150 10c-40 40-58 100-46 170 44-34 64-96 46-170Z" />
        <path d="M120 120c-56 6-96 44-110 104 54-4 96-44 110-104Z" />
        <path d="M160 170c-28 34-34 84-14 140 32-34 38-84 14-140Z" />
        <path d="M104 180c6 46-4 92-30 138" fill="none" stroke="currentColor" strokeWidth="3" />
      </svg>

      <div className="relative mx-auto max-w-[1440px]">
        <div className="mb-8 grid gap-4 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-start lg:gap-14">
          <h2 id="media-title" className="font-display text-4xl font-bold leading-[0.95] text-olive-deep sm:text-5xl lg:text-[3.5rem]">
            Your Pilates Haven <br className="hidden lg:block" />
            <span className="text-moss">in Bali</span>
          </h2>
          <p className="max-w-lg text-lg leading-relaxed text-olive/85 lg:pt-3">
            A calm, light-filled reformer studio in the heart of Ungasan, Bali. Made to help you move better, feel stronger and live more
            mindfully.
          </p>
        </div>

        <div className="relative grid grid-cols-2 gap-3 lg:grid-cols-[minmax(0,6fr)_minmax(0,3fr)_minmax(0,3fr)] lg:items-center lg:gap-4">
          <div className="col-span-2 h-[400px] overflow-hidden rounded-3xl sm:h-[460px] lg:col-span-1 lg:h-[clamp(340px,28vw,440px)]">
            <StudioVideo />
          </div>
          {stills.map((s) => (
            // The stills stand a little taller than the video, as in a gallery wall
            <div key={s.src} className="relative h-[300px] overflow-hidden rounded-3xl sm:h-[420px] lg:h-[calc(clamp(340px,28vw,440px)+3rem)]">
              <Image src={s.src} alt={s.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" style={{ objectPosition: s.position }} />
            </div>
          ))}
        </div>

        <ul className="mx-auto mt-10 grid max-w-[76rem] gap-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-olive/15 lg:mt-8">
          {pillars.map(({ label, note, Icon }) => (
            <li key={label} className="flex items-center gap-4 sm:px-6 lg:gap-5">
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-stone/70 text-olive-deep lg:size-16">
                <Icon />
              </span>
              <span>
                <span className="block font-display text-xl font-semibold leading-tight text-olive-deep">{label}</span>
                <span className="mt-1 block text-sm leading-snug text-moss">{note}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
