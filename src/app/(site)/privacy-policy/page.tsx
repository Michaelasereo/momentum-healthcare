import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-overrides";
import { LegalPage } from "@/components/LegalPage";

const intro = "How Momentum Healthcare collects, uses and protects your personal data, in line with the Nigeria Data Protection Act 2023.";
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/privacy-policy", { title: "Privacy Policy", description: intro });
}

export default function PrivacyPage() {
  return (
    <LegalPage
      path="/privacy-policy"
      title="Privacy Policy"
      intro={intro}
      updated="December 2026"
      sections={[
        { heading: "Who we are", body: "Momentum Healthcare is the data controller for personal data collected through this website." },
        { heading: "Data we collect", body: "We collect only what each form needs.", list: ["Contact and enquiry details", "Demo request and booking details", "Newsletter subscriptions", "CVs and job applications", "Report download details"] },
        { heading: "How we use your data", body: "To respond to enquiries, run demos, send updates you asked for and assess job applications." },
        { heading: "Lawful basis", body: "Consent, legitimate interests or steps before a contract, depending on the form." },
        { heading: "Sharing and processors", body: "We use Zoho to manage enquiries and email marketing, Calendly for bookings, and Supabase and Vercel to host this website and its data." },
        { heading: "Retention", body: "We keep data only as long as needed for the purpose it was collected. CVs submitted to our talent pool are kept for 12 months, then deleted." },
        { heading: "Your rights", body: "You can ask to access, correct or delete your data, object to processing, or withdraw consent at any time." },
        { heading: "Contact for privacy requests", body: "Email privacy@momentumhealthcare.org (to be confirmed)." },
      ]}
    />
  );
}
