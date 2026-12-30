import type { QA } from "@/components/sections";
import { productContent } from "@/lib/product-content";
import { consultingFaq, serviceContent } from "@/lib/service-content";
import { consultingPages } from "@/lib/pages";

export const CONTACT_FAQ: QA[] = [
  { q: "How quickly will you reply?", a: "We reply to every enquiry within one working day." },
  { q: "Who should I contact about a partnership?", a: "Choose “Business and partnerships” in the form above and our business development team will get back to you." },
  { q: "How do I get pricing for a product?", a: "Request a demo or choose “EMR and ERP products” in the form. Pricing depends on your organisation's size and needs." },
  { q: "Can I visit your office?", a: "Yes, by appointment. Book a time above and we will share directions." },
];

export const DEMO_FAQ: QA[] = [
  { q: "How long is a demo?", a: "Most demos take 30 to 45 minutes, including time for your questions." },
  { q: "Can my whole team join?", a: "Yes. Add your colleagues to the calendar invite so everyone who will use the product can see it." },
  { q: "Is the demo free?", a: "Yes. Demos are free and there is no obligation to buy." },
  { q: "What happens after the demo?", a: "We send a summary and a proposal based on your organisation's needs, and answer any follow-up questions." },
];

/** The designed FAQ for a page, or null when the page has no FAQ section. */
export function defaultFaq(path: string): QA[] | null {
  if (path === "/contact") return CONTACT_FAQ;
  if (path === "/request-a-demo") return DEMO_FAQ;
  const service = path.match(/^\/services\/([\w-]+)$/)?.[1];
  if (service && serviceContent[service]) return serviceContent[service].faq;
  const sub = path.match(/^\/services\/healthcare-consulting\/([\w-]+)$/)?.[1];
  if (sub && consultingPages[sub]) return consultingFaq(consultingPages[sub].title);
  const product = path.match(/^\/products\/([\w-]+)$/)?.[1];
  if (product && productContent[product]) return productContent[product].faq;
  return null;
}
