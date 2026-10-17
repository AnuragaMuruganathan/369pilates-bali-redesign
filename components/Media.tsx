import Image from "next/image";
import { site } from "@/lib/site";
import Reveal from "./Reveal";
import StudioVideo from "./StudioVideo";

const stills = [
  { src: "/images/session-standing.jpg", alt: "Standing arm work with light weights on the reformer" },
  { src: "/images/session-bend.jpg", alt: "Standing forward bend with a handle on the reformer" },
];

export default function Media() {
  return (
    <section aria-labelledby="media-title" className="bg-pale px-4 py-12 sm:px-6 lg:px-10 lg:py-20">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-6 lg:mb-8">
          <h2 id="media-title" className="max-w-3xl text-balance font-display text-4xl leading-none text-olive sm:text-5xl lg:text-[3.5rem]">
            {site.tagline}
          </h2>
          <p className="mt-3 max-w-md text-lg text-olive">A calm, light-filled reformer studio.</p>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-[minmax(0,6fr)_minmax(0,3fr)_minmax(0,3fr)] lg:gap-4">
          <div className="col-span-2 overflow-hidden rounded-3xl lg:col-span-1">
            <StudioVideo />
          </div>
          {stills.map((s) => (
            <Reveal key={s.src} className="relative min-h-[300px] rounded-3xl sm:min-h-[420px]">
              <Image src={s.src} alt={s.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover object-[50%_30%]" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
