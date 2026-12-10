import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-overrides";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { LeadForm } from "@/components/LeadForm";
import { BookingEmbed, FAQ } from "@/components/sections";
import { Button, SectionHeading } from "@/components/ui";
import { getSettings } from "@/lib/settings";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/contact", {
  title: "Contact",
  description: "Get in touch with Momentum Healthcare about consulting, digital health products, partnerships or a demo.",
});
}

export default async function ContactPage() {
  const st = await getSettings();
  const details = [
    { icon: Mail, label: "Email", value: st.email, href: `mailto:${st.email}` },
    { icon: Phone, label: "Phone", value: st.phone, href: `tel:${st.phone.replace(/\s/g, "")}` },
    { icon: MapPin, label: "Office", value: st.address },
    { icon: Clock, label: "Hours", value: st.hours },
  ];
  return (
    <>
      <PageIntro
        path="/contact"
        eyebrow="Get in touch"
        title="How can we help?"
        intro="Choose the type of enquiry so your message reaches the right team."
        crumbs={[{ label: "Contact" }]}
      />

      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-[var(--radius-card)] border border-line p-6 md:p-10">
            <h2 className="mb-6 text-2xl font-semibold">Send us a message</h2>
            <Suspense>
              <LeadForm
                kind="contact"
                sourcePage="/contact"
                topics={["General enquiries", "Business and partnerships", "EMR and ERP products", "Request a demo"]}
                submitLabel="Send enquiry"
              />
            </Suspense>
            <p className="mt-4 text-sm text-muted">We reply within one working day.</p>
          </div>
          <aside className="flex flex-col gap-6">
            {details.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-tint-blue text-brand-blue">
                  <Icon className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm text-muted">{label}</p>
                  {href ? (
                    <a href={href} className="font-medium hover:text-brand-blue">
                      {value}
                    </a>
                  ) : (
                    <p className="font-medium">{value}</p>
                  )}
                </div>
              </div>
            ))}
            <iframe
              title="Momentum Healthcare office location"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(st.address)}&z=13&output=embed`}
              loading="lazy"
              className="mt-2 aspect-[4/3] w-full rounded-[var(--radius-card)] border border-line"
            />
          </aside>
        </div>
      </section>

      <section className="section bg-surface" id="book">
        <div className="container-site flex flex-col gap-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Prefer to talk?"
              title="Book an appointment with our team"
              intro="Pick a time for a call about consulting, our products or a partnership."
            />
            <Button href="/request-a-demo" variant="link">
              Or request a product demo
            </Button>
          </div>
          <BookingEmbed title="Book a call with Momentum Healthcare" />
        </div>
      </section>

      <FAQ
        items={[
          { q: "How quickly will you reply?", a: "We reply to every enquiry within one working day." },
          { q: "Who should I contact about a partnership?", a: "Choose “Business and partnerships” in the form above and our business development team will get back to you." },
          { q: "How do I get pricing for a product?", a: "Request a demo or choose “EMR and ERP products” in the form. Pricing depends on your organisation's size and needs." },
          { q: "Can I visit your office?", a: "Yes, by appointment. Book a time above and we will share directions." },
        ]}
      />
    </>
  );
}
