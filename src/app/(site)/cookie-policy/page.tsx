import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-overrides";
import { LegalPage } from "@/components/LegalPage";

const intro = "What cookies are, which ones we use and how to manage your preferences.";
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/cookie-policy", { title: "Cookie Policy", description: intro });
}

export default function CookiePage() {
  return (
    <LegalPage
      path="/cookie-policy"
      title="Cookie Policy"
      intro={intro}
      updated="December 2026"
      sections={[
        { heading: "What cookies are", body: "Cookies are small text files stored on your device that help websites work and remember your preferences." },
        { heading: "Cookies we use", list: ["Essential cookies that keep the website and staff sign-in working", "Chat cookies set by Zoho SalesIQ when the chat box is used", "Booking cookies set by Calendly when you book a demo or call", "Analytics cookies, only if you agree to them"] },
        { heading: "Managing your preferences", body: "You can block or delete cookies in your browser settings. Blocking essential cookies may stop parts of the website from working." },
        { heading: "Changes to this notice", body: "We will update this page if the cookies we use change." },
      ]}
    />
  );
}
