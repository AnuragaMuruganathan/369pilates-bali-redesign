import type { Metadata } from "next";
import Contact from "@/components/Contact";
import PageHeader from "@/components/PageHeader";
import PlanCard from "@/components/PlanCard";
import { plans, type Plan } from "@/lib/plans";

export const metadata: Metadata = {
  title: "Plans & Pricing",
  description: "Single visits, class packs, private and duet packages at 369 Pilates Bali.",
};

const groups: Plan["group"][] = ["Reformer Classes", "Private & Duet"];

export default function PricingPage() {
  return (
    <>
      <PageHeader title="Plans & Pricing" intro="Packs lower the price per session." image="/images/studio-windows.jpg" />
      {groups.map((group, gi) => {
        const list = plans.filter((p) => p.group === group);
        return (
          <section
            key={group}
            aria-labelledby={`group-${gi}`}
            className={`px-4 py-12 sm:px-6 lg:px-10 lg:py-20 ${gi % 2 ? "bg-cream" : "bg-pale"}`}
          >
            <div className="mx-auto max-w-[1440px]">
              <h2 id={`group-${gi}`} className="mb-6 font-display text-4xl leading-none text-olive sm:text-5xl lg:mb-8 lg:text-[3.5rem]">
                {group}
              </h2>
              <div
                data-hide-float
                className={`grid gap-3 sm:grid-cols-2 lg:gap-4 sm:max-lg:[&>*:last-child:nth-child(odd)]:col-span-2 ${
                  list.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"
                }`}
              >
                {list.map((plan) => (
                  <PlanCard key={plan.name} plan={plan} />
                ))}
              </div>
            </div>
          </section>
        );
      })}
      <Contact />
    </>
  );
}
