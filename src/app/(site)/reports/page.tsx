import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { ComingNext } from "@/components/ComingNext";

export const metadata: Metadata = {
  title: "Reports",
  description: "Free industry reports, whitepapers and practical guides for healthcare organisations.",
};

export default function ReportsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Reports"
        title="Reports and guides"
        intro="Free industry reports, whitepapers and practical guides for healthcare organisations."
        crumbs={[{ label: "Resources" }, { label: "Reports" }]}
      />
      <ComingNext section="Reports" />
    </>
  );
}
