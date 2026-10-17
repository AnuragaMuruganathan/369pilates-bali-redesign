import type { Metadata } from "next";
import ClassGrid from "@/components/ClassGrid";
import Contact from "@/components/Contact";
import PageHeader from "@/components/PageHeader";
import Schedule from "@/components/Schedule";

export const metadata: Metadata = {
  title: "Classes",
  description: "Reformer group classes, beginner sessions, private and duet training at 369 Pilates Bali in Ungasan.",
};

export default function ClassesPage() {
  return (
    <>
      <PageHeader title="Classes" intro="Choose your session and book on WhatsApp." image="/images/studio-reception.jpg" />
      <section aria-label="All classes" className="bg-pale px-4 py-12 sm:px-6 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-[1440px]">
          <ClassGrid level={2} />
          <Schedule level={2} />
        </div>
      </section>
      <Contact />
    </>
  );
}
