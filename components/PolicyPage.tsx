import type { Policy } from "@/lib/policies";
import { BookButton } from "./Button";

export default function PolicyPage({ policy }: { policy: Policy }) {
  return (
    <section className="mx-auto grid max-w-[1440px] gap-8 px-4 pb-12 pt-[calc(var(--card-h)+1.5rem)] sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:px-10 lg:pb-16 lg:pt-[calc(var(--card-h)+3rem)]">
      <div>
        <h1 className="font-display text-5xl uppercase leading-[0.9] text-olive sm:text-6xl lg:text-7xl">{policy.title}</h1>
        <p className="mt-4 text-base text-olive">Questions? We reply fastest on WhatsApp.</p>
        <BookButton label="Message us" className="mt-4" />
      </div>
      <dl className="grid gap-px self-start overflow-hidden rounded-3xl bg-olive/15 ring-1 ring-olive/15 sm:grid-cols-2 sm:[&>*:last-child:nth-child(odd)]:col-span-2">
        {policy.sections.map((s) => (
          <div key={s.heading} className="bg-cream p-5 lg:p-6">
            <dt className="font-display text-2xl text-olive">{s.heading}</dt>
            <dd className="mt-2 text-base leading-relaxed text-moss">{s.body}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
