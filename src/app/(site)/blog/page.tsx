import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { ComingNext } from "@/components/ComingNext";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles on digital health, healthcare operations, medical tourism and building the healthcare workforce.",
};

export default function BlogPage() {
  return (
    <>
      <PageIntro
        eyebrow="Insights"
        title="Insights from Momentum"
        intro="Articles on digital health, healthcare operations, medical tourism and building the healthcare workforce."
        crumbs={[{ label: "Resources" }, { label: "Blog" }]}
      />
      <ComingNext section="Blog" />
    </>
  );
}
