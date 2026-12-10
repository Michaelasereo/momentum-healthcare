import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { ComingNext } from "@/components/ComingNext";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "What cookies are, which ones we use and how to manage your preferences.",
};

export default function CookiePage() {
  return (
    <>
      <PageIntro
        eyebrow="Legal"
        title="Cookie Policy"
        intro="What cookies are, which ones we use and how to manage your preferences."
        crumbs={[{ label: "Cookie Policy" }]}
      />
      <ComingNext section="Cookie Policy" />
    </>
  );
}
