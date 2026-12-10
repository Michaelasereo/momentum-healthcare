import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { ComingNext } from "@/components/ComingNext";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Momentum Healthcare collects, uses and protects your personal data, in line with the Nigeria Data Protection Act.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageIntro
        eyebrow="Legal"
        title="Privacy Policy"
        intro="How Momentum Healthcare collects, uses and protects your personal data, in line with the Nigeria Data Protection Act."
        crumbs={[{ label: "Privacy Policy" }]}
      />
      <ComingNext section="Privacy Policy" />
    </>
  );
}
