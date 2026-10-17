import ClassGrid from "@/components/ClassGrid";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Media from "@/components/Media";
import Schedule from "@/components/Schedule";
import { Testimonial } from "@/components/Trust";
import PlanCard from "@/components/PlanCard";
import SectionHead from "@/components/SectionHead";
import Story from "@/components/Story";
import { plans } from "@/lib/plans";

export default function Home() {
  // Single classes are priced in the Classes menu; the home page shows only the packs.
  const packs = plans.filter((p) => p.group === "Reformer Classes" && p.sessions > 1);

  return (
    <>
      <Hero />

      <section aria-labelledby="classes-title" className="bg-pale px-4 py-12 sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-[1440px]">
          <SectionHead id="classes-title" title="Classes" link={{ href: "/classes", label: "All classes" }} />
          <ClassGrid />
          <Schedule />
        </div>
      </section>

      <Story />

      <section aria-labelledby="plans-title" className="bg-cream px-4 py-12 sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-[1440px]">
          <SectionHead id="plans-title" title="Class Packs" link={{ href: "/pricing", label: "All plans & pricing" }} />
          <div data-hide-float className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {packs.map((plan) => (
              <PlanCard key={plan.name} plan={plan} />
            ))}
          </div>
        </div>
      </section>

      <Media />
      <Testimonial />
      <Contact />
    </>
  );
}
