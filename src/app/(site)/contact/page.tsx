import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { ComingNext } from "@/components/ComingNext";

export const metadata: Metadata = {
  title: "Contact",
  description: "Choose the type of enquiry so your message reaches the right team.",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Get in touch"
        title="How can we help?"
        intro="Choose the type of enquiry so your message reaches the right team."
        crumbs={[{ label: "Contact" }]}
      />
      <ComingNext section="Contact" />
    </>
  );
}
