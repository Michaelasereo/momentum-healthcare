import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { ComingNext } from "@/components/ComingNext";

export const metadata: Metadata = {
  title: "About Us",
  description: "Momentum Healthcare is a healthcare services and technology organisation committed to supporting the growth and development of the healthcare industry through professional services, innovative solutions and strategic partnerships.",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="Who we are"
        title="Advancing Healthcare Through Expertise, Innovation and Meaningful Partnerships."
        intro="Momentum Healthcare is a healthcare services and technology organisation committed to supporting the growth and development of the healthcare industry through professional services, innovative solutions and strategic partnerships."
        crumbs={[{ label: "About Us" }]}
      />
      <ComingNext section="About Us" />
    </>
  );
}
