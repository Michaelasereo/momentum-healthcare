import { consultingPages, productIntros, servicePages } from "@/lib/pages";
import { products } from "@/lib/site";

export type PageEntry = { path: string; name: string; group: string; headline?: string; intro?: string };

/** Every page the team can edit under CMS → Pages, with its default hero copy. */
export const PAGE_REGISTRY: PageEntry[] = [
  { path: "/", name: "Home", group: "Core", headline: "Your Reliable Partner in Healthcare Services and Digital Health Innovation" },
  { path: "/about", name: "About Us", group: "Core", headline: "Advancing Healthcare Through Expertise, Innovation and Meaningful Partnerships." },
  { path: "/about/team", name: "Our Team", group: "Core", headline: "The People Behind Momentum" },
  { path: "/contact", name: "Contact", group: "Core", headline: "How can we help?" },
  { path: "/request-a-demo", name: "Request a Demo", group: "Core", headline: "See our products in action" },
  { path: "/services", name: "Services overview", group: "Services", headline: "Our Services" },
  ...Object.values(servicePages).map((p) => ({ path: p.path, name: p.title, group: "Services", headline: p.headline, intro: p.intro })),
  ...Object.values(consultingPages).map((p) => ({ path: p.path, name: p.title, group: "Healthcare Consulting", headline: p.headline, intro: p.intro })),
  { path: "/products", name: "Products overview", group: "Products", headline: "Digital Solutions for Better Healthcare Management" },
  ...products.map((p) => ({ path: `/products/${p.slug}`, name: p.title, group: "Products", headline: p.title, intro: productIntros[p.slug] })),
  { path: "/blog", name: "Blog", group: "Resources" },
  { path: "/projects", name: "Projects", group: "Resources", headline: "Work we have delivered" },
  { path: "/reports", name: "Reports", group: "Resources", headline: "Reports and guides" },
  { path: "/careers", name: "Careers", group: "Careers", headline: "Current vacancies" },
  { path: "/careers/other-companies", name: "Other company roles", group: "Careers", headline: "Roles at other healthcare organisations" },
  { path: "/privacy-policy", name: "Privacy Policy", group: "Legal" },
  { path: "/cookie-policy", name: "Cookie Policy", group: "Legal" },
  { path: "/accessibility", name: "Accessibility", group: "Legal" },
];
