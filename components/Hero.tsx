import Image from "next/image";
import Link from "next/link";
import { whatsappLink } from "@/lib/site";
import HeroLoop from "./HeroLoop";
import { ArrowIcon, WhatsAppIcon } from "./Icons";

const pill =
  "group inline-flex min-h-12 whitespace-nowrap items-center justify-center gap-3 rounded-full px-6 text-base font-semibold transition-colors duration-200 active:translate-y-px lg:min-h-14 lg:px-7";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      data-hide-float
      className="relative h-svh min-h-[560px] overflow-hidden bg-olive-deep md:h-[calc(100svh-2.5rem)] lg:h-[calc(100svh-2.75rem)]"
    >
      <Image
        src="/images/studio-reception.jpg"
        alt="369 Pilates reformer studio with warm wood and soft lighting"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[30%_50%]"
      />
      {/* The studio loop sits on the right and fades into the room photo */}
      <div className="absolute inset-y-0 right-0 hidden w-[40%] [mask-image:linear-gradient(to_right,transparent,black_35%)] md:block">
        <HeroLoop />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-olive-deep/35 via-olive-deep/45 to-olive-deep/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-olive-deep/75 via-transparent to-olive-deep/20" />

      <div className="hero-copy relative flex h-full flex-col justify-end px-5 pb-10 pt-[calc(var(--card-h)+2rem)] text-cream sm:px-10 md:justify-center md:pb-0 md:pr-[38%] md:pt-[calc(var(--card-h)+5rem)] lg:pl-[24%] lg:pr-[8%] xl:pl-[30%] xl:pr-[10%]">
        <h1
          id="hero-title"
          translate="no"
          className="max-w-3xl font-display text-[2.6rem] leading-[1.05] max-[380px]:text-[2.25rem] min-[420px]:text-5xl [text-shadow:0_2px_24px_rgba(0,0,0,0.3)] sm:text-6xl lg:text-[4.5rem] xl:text-[5.25rem]"
        >
          369 Pilates
          <br />
          Reformer Studio
        </h1>
        <p className="mt-5 max-w-md text-pretty text-lg text-cream [text-shadow:0_1px_12px_rgba(0,0,0,0.45)] lg:mt-6 lg:text-xl">
          Strength and flexibility for holistic well-being.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className={`${pill} bg-lime text-olive-deep hover:bg-cream`}
          >
            <WhatsAppIcon className="size-5 shrink-0" />
            Book on WhatsApp
            <ArrowIcon className="ml-1 size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
          <Link href="/#classes" className={`${pill} border border-cream/80 bg-black/25 text-cream backdrop-blur-sm hover:bg-cream hover:text-olive-deep`}>
            View Classes
            <ArrowIcon className="ml-1 size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
