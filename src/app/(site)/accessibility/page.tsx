import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { ComingNext } from "@/components/ComingNext";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "Our commitment to making this website usable for everyone.",
};

export default function AccessibilityPage() {
  return (
    <>
      <PageIntro
        eyebrow="Legal"
        title="Accessibility"
        intro="Our commitment to making this website usable for everyone."
        crumbs={[{ label: "Accessibility" }]}
      />
      <ComingNext section="Accessibility" />
    </>
  );
}
