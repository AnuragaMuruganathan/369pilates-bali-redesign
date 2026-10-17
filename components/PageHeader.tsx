import Image from "next/image";

export default function PageHeader({ title, intro, image }: { title: string; intro?: string; image?: string }) {
  return (
    <section className="grid border-b border-olive/15 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <div className="flex flex-col justify-end px-4 pb-8 pt-[calc(var(--card-h)+1.5rem)] sm:px-6 lg:px-10 lg:pb-10 lg:pt-[calc(var(--card-h)+2.5rem)]">
        <h1 className="font-display text-6xl uppercase leading-[0.9] text-olive sm:text-7xl lg:text-8xl">{title}</h1>
        {intro && <p className="mt-4 max-w-lg text-lg text-moss">{intro}</p>}
      </div>
      {image && (
        // Starts below the floating nav and shares its right edge, so the frame is never clipped
        <div className="relative mb-8 mr-6 mt-[calc(var(--card-h)+1.5rem)] hidden min-h-[240px] overflow-hidden rounded-3xl md:block lg:mb-10">
          <Image src={image} alt="" fill priority sizes="40vw" className="object-cover" />
          <div className="absolute inset-3 rounded-2xl border-2 border-gold/80" aria-hidden="true" />
        </div>
      )}
    </section>
  );
}
