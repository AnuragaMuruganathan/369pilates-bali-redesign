import Image from "next/image";
import { packSaving, type Plan } from "@/lib/plans";
import { formatRp, whatsappLink } from "@/lib/site";
import { ArrowIcon, WhatsAppIcon } from "./Icons";

export default function PlanCard({ plan, as: Title = "h3" }: { plan: Plan; as?: "h3" | "h4" }) {
  const perSession = Math.round(plan.price / plan.sessions);
  const saving = packSaving(plan);
  const featured = plan.featured;

  const badges = (onPhoto: boolean) => (
    <>
      {featured && <span className="rounded-full bg-lime px-3 py-1 text-xs font-semibold text-olive-deep">Intro pack</span>}
      {saving > 0 && (
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-300 ${
            featured
              ? `text-cream ring-1 ring-cream/25 ${onPhoto ? "bg-olive-deep/45 backdrop-blur-sm" : "bg-cream/10"}`
              : "bg-pale text-olive-deep group-hover/card:bg-lime"
          }`}
        >
          Save {saving}%
        </span>
      )}
    </>
  );

  return (
    // Five subgrid rows (badges, name, caption, divider, price) line up across every card in a grid row
    <article
      className={`group/card relative row-span-5 grid grid-rows-subgrid gap-0 rounded-3xl p-5 transition-[translate,box-shadow,background-color] duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-2 motion-reduce:transition-colors motion-reduce:hover:translate-y-0 sm:p-6 ${
        featured
          ? "bg-olive text-cream shadow-[0_28px_56px_-28px_rgba(47,59,28,0.7)] hover:shadow-[0_40px_72px_-28px_rgba(47,59,28,0.85)]"
          : "bg-white/70 text-olive ring-1 ring-olive/10 shadow-[0_24px_48px_-32px_rgba(47,59,28,0.35)] hover:bg-white hover:shadow-[0_36px_64px_-28px_rgba(47,59,28,0.45)] hover:ring-olive/25"
      }`}
    >
      {plan.image ? (
        // The photo takes the badge row's place, with the badges laid over it
        <div className="relative -mx-5 -mt-5 mb-5 h-40 overflow-hidden rounded-t-3xl sm:-mx-6 sm:-mt-6 lg:h-44">
          <Image
            src={plan.image.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 18vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover/card:scale-105 motion-reduce:transition-none"
            style={{ objectPosition: plan.image.position }}
          />
          <div
            className={`absolute inset-0 ${featured ? "bg-gradient-to-t from-olive via-olive/10 to-transparent" : "bg-gradient-to-t from-black/15 to-transparent"}`}
            aria-hidden="true"
          />
          <div className="absolute left-4 top-4 flex flex-wrap gap-2 sm:left-5 sm:top-5">{badges(true)}</div>
        </div>
      ) : (
        <div className={`flex flex-wrap items-start gap-2 ${featured || saving > 0 ? "pb-5" : ""}`}>{badges(false)}</div>
      )}

      <Title className="self-end font-display text-2xl leading-tight lg:text-[1.375rem] xl:text-[1.75rem]">{plan.name}</Title>
      <p className={`mt-1 text-sm ${featured ? "text-cream/75" : "text-moss"}`}>
        {plan.sessions === 1 ? "1 session" : `${plan.sessions} sessions`}
        {plan.includes ? `, ${plan.includes}` : ""}
      </p>

      {/* Divider draws across on hover */}
      <div className={`relative my-6 h-px ${featured ? "bg-cream/15" : "bg-olive/10"}`}>
        <span
          className={`absolute inset-0 origin-left scale-x-0 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/card:scale-x-100 ${
            featured ? "bg-lime" : "bg-olive"
          }`}
          aria-hidden="true"
        />
      </div>

      {/* The container lives here, not on the card: containment would switch the subgrid off */}
      <div className="@container self-end">
        <p
          className={`origin-left whitespace-nowrap font-display text-[clamp(1.25rem,14cqi,2.25rem)] leading-none tabular-nums transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover/card:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover/card:scale-100 ${
            featured ? "text-lime" : "text-olive-deep"
          }`}
        >
          {formatRp(plan.price)}
        </p>
        <p className={`mt-2 min-h-5 text-sm tabular-nums ${featured ? "text-cream/75" : "text-moss"}`}>
          {plan.sessions > 1 ? `${formatRp(perSession)} per session` : ""}
        </p>
        <a
          href={whatsappLink(plan.name)}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-5 flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full text-sm font-semibold transition-colors duration-300 ${
            featured ? "bg-lime text-olive-deep hover:bg-cream" : "bg-olive text-cream group-hover/card:bg-olive-deep hover:!bg-lime hover:!text-olive-deep"
          }`}
        >
          <WhatsAppIcon className="size-[18px] shrink-0" />
          Book
          <span className="sr-only"> {plan.name} on WhatsApp</span>
          <ArrowIcon className="size-4 transition-transform duration-300 group-hover/card:translate-x-1" />
        </a>
      </div>
    </article>
  );
}
