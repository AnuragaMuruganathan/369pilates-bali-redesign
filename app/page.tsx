import ClassPacks from "@/components/ClassPacks";
import Classes from "@/components/Classes";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Media from "@/components/Media";
import { Testimonial } from "@/components/Trust";
import Story from "@/components/Story";

export default function Home() {
  return (
    <>
      <Hero />

      <Classes />

      <ClassPacks />

      <Story />

      <Media />
      <Testimonial />
      <Contact />
    </>
  );
}
