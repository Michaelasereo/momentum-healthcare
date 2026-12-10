import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { ComingNext } from "@/components/ComingNext";

export const metadata: Metadata = {
  title: "Request a Demo",
  description: "Tell us about your organisation, pick a time, and we will walk you through the product that fits your team.",
};

export default function DemoPage() {
  return (
    <>
      <PageIntro
        eyebrow="Request a demo"
        title="See our products in action"
        intro="Tell us about your organisation, pick a time, and we will walk you through the product that fits your team."
        crumbs={[{ label: "Request a Demo" }]}
      />
      <ComingNext section="Request a Demo" />
    </>
  );
}
