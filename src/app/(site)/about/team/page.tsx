import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { Photo } from "@/components/ui";
import { photos } from "@/lib/photos";
import { ComingNext } from "@/components/ComingNext";

export const metadata: Metadata = {
  title: "Our Team",
  description: "Behind every meaningful solution is a team of people committed to making it happen. Our team brings together different professional backgrounds, skills and areas of expertise, united by a shared interest in healthcare development and innovation.",
};

export default function TeamPage() {
  return (
    <>
      <PageIntro
        eyebrow="Our team"
        title="The People Behind Momentum"
        intro="Behind every meaningful solution is a team of people committed to making it happen. Our team brings together different professional backgrounds, skills and areas of expertise, united by a shared interest in healthcare development and innovation."
        crumbs={[{ label: "About Us", href: "/about" }, { label: "Our Team" }]}
      >
        <Photo photo={photos.projects[2]} priority className="aspect-[4/3] w-full md:aspect-[1200/480]" />
      </PageIntro>
      <ComingNext section="Our Team" />
    </>
  );
}
