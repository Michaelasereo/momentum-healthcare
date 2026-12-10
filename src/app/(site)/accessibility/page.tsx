import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-overrides";
import { LegalPage } from "@/components/LegalPage";

const intro = "Our commitment to making this website usable for everyone.";
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/accessibility", { title: "Accessibility", description: intro });
}

export default function AccessibilityPage() {
  return (
    <LegalPage
      path="/accessibility"
      title="Accessibility"
      intro={intro}
      updated="December 2026"
      sections={[
        { heading: "Our commitment", body: "We want everyone to be able to use this website, including people who use screen readers, keyboard navigation or magnification." },
        { heading: "Standards we follow", body: "We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA." },
        { heading: "Known limitations", body: "Some third-party content, such as embedded booking calendars and maps, may not be fully accessible. Contact us and we will help you another way." },
        { heading: "Report an issue", body: "If something on this website is hard to use, email hello@momentumhealthcare.org and we will respond within five working days." },
      ]}
    />
  );
}
