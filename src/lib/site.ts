// Central content model for navigation, services and products.
// Page copy that the operations team edits lives in Supabase; this file
// holds the structural data the whole site depends on.

export type Accent = "blue" | "red" | "yellow" | "green";

export const site = {
  name: "Momentum Healthcare",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.momentumhealthcare.org",
  description:
    "Momentum Healthcare is a healthcare services and technology organisation supporting the growth of the healthcare industry through consulting, digital health software, health digital marketing, training and medical tourism.",
  email: "hello@momentumhealthcare.org",
  phone: "+234 000 000 0000",
  address: "Lagos, Nigeria",
  copyrightYear: 2026,
};

export type Service = {
  slug: string;
  title: string;
  short: string;
  accent: Accent;
  children?: { slug: string; title: string }[];
};

// Order agreed with the client: Health Digital Marketing, Digital Health Software,
// Consulting, Academy, Medical Tourism.
export const services: Service[] = [
  {
    slug: "health-digital-marketing",
    title: "Health Digital Marketing",
    short:
      "We help healthcare brands strengthen their visibility and communicate effectively with their audiences through strategic media management, content and targeted advertising.",
    accent: "blue",
  },
  {
    slug: "digital-health-software-development",
    title: "Digital Health Software Development",
    short:
      "We design, build and deploy digital health software for hospitals, clinics, HMOs, laboratories, public health programmes and health startups.",
    accent: "red",
  },
  {
    slug: "healthcare-consulting",
    title: "Healthcare Consulting",
    short:
      "We provide tailored consulting services that help healthcare businesses and organisations improve operations, make informed decisions and achieve sustainable growth.",
    accent: "green",
    children: [
      { slug: "hr-support", title: "HR Support" },
      { slug: "medical-research-assistance", title: "Medical Research Assistance" },
      {
        slug: "healthcare-strategy-and-operational-consulting",
        title: "Healthcare Strategy and Operational Consulting",
      },
      {
        slug: "marketing-intelligence-and-data-analytics",
        title: "Marketing Intelligence and Data Analytics",
      },
    ],
  },
  {
    slug: "momentum-academy",
    title: "Momentum Academy",
    short:
      "We support the development of healthcare professionals through learning, mentorship, staffing support and access to educational opportunities.",
    accent: "yellow",
  },
  {
    slug: "medical-tourism",
    title: "Medical Tourism",
    short:
      "We connect patients with healthcare providers and treatment opportunities beyond their immediate locations, supporting a more coordinated medical tourism experience.",
    accent: "blue",
  },
];

export type ProductGlyph = "cross" | "tooth" | "pill" | "dumbbell" | "bone" | "hardhat";

export type Product = {
  slug: string;
  title: string;
  navTitle: string;
  short: string;
  glyph: ProductGlyph;
  badge: Accent;
  /** Word in the folder of the product logo lockup, e.g. "EMR". */
  logoLabel: string;
  screens: { src: string; caption: string }[];
};

export const products: Product[] = [
  {
    slug: "multi-specialist-hospital",
    logoLabel: "EMR",
    title: "Multi-Specialist Hospital EMR",
    navTitle: "Multi-specialist Hospital",
    short: "Operations and clinical workflows for multi-specialist hospitals.",
    glyph: "cross",
    badge: "red",
    screens: [
      { src: "/screens/hosp-1.png", caption: "Medical Director dashboard" },
      { src: "/screens/hosp-2.png", caption: "Patient queue" },
    ],
  },
  {
    slug: "dental-emr",
    logoLabel: "EMR",
    title: "Dental EMR",
    navTitle: "Dental EMR",
    short: "Electronic medical records for dental practices and providers.",
    glyph: "tooth",
    badge: "blue",
    screens: [
      { src: "/screens/dent-1.png", caption: "Receptionist appointments" },
      { src: "/screens/dent-2.png", caption: "DICOM imaging viewer" },
    ],
  },
  {
    slug: "pharmacy-management",
    logoLabel: "ERP",
    title: "Retail and Wholesale Pharmacy",
    navTitle: "Pharmacy Management",
    short: "Stock, purchasing and sales for pharmacies and distributors.",
    glyph: "pill",
    badge: "green",
    screens: [
      { src: "/screens/pharm-1.png", caption: "Point-of-sale checkout" },
      { src: "/screens/pharm-2.png", caption: "Inventory reports" },
    ],
  },
  {
    slug: "gym-and-spa-management",
    logoLabel: "ERP",
    title: "Gym and Spa Management",
    navTitle: "Gym and Spa Management",
    short: "Memberships, bookings and payments for wellness facilities.",
    glyph: "dumbbell",
    badge: "yellow",
    screens: [
      { src: "/screens/gym-1.png", caption: "Member CRM" },
      { src: "/screens/gym-2.png", caption: "Front desk appointments" },
    ],
  },
  {
    slug: "physiotherapy-emr",
    logoLabel: "EMR",
    title: "Physiotherapy EMR",
    navTitle: "Physiotherapy EMR",
    short: "Records, assessments and treatment plans for physio clinics.",
    glyph: "bone",
    badge: "red",
    screens: [
      { src: "/screens/physio-1.png", caption: "Appointments" },
      { src: "/screens/physio-2.png", caption: "Investigation queue" },
    ],
  },
  {
    slug: "occupational-health",
    logoLabel: "EMR",
    title: "Occupational Health Management",
    navTitle: "Occupational Health",
    short: "Employee health records for HSE and occupational medicine teams.",
    glyph: "hardhat",
    badge: "green",
    screens: [
      { src: "/screens/occ-1.png", caption: "HSE dashboard" },
      { src: "/screens/occ-2.png", caption: "Fitness certificates" },
    ],
  },
];

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const mainNav: NavItem[] = [
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "About Momentum", href: "/about" },
      { label: "Our Team", href: "/about/team" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: services.map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
  },
  {
    label: "Products",
    href: "/products",
    children: products.map((p) => ({ label: p.navTitle, href: `/products/${p.slug}` })),
  },
  {
    label: "Resources",
    href: "/blog",
    children: [
      { label: "Blog", href: "/blog" },
      { label: "Projects", href: "/projects" },
      { label: "Reports", href: "/reports" },
    ],
  },
  {
    label: "Careers",
    href: "/careers",
    children: [
      { label: "Careers at Momentum", href: "/careers" },
      { label: "Roles at other companies", href: "/careers/other-companies" },
    ],
  },
];

export const footerNav = {
  Services: services.map((s) => ({
    label: s.title === "Digital Health Software Development" ? "Digital Health Software" : s.title,
    href: `/services/${s.slug}`,
  })),
  Products: products.map((p) => ({ label: p.navTitle, href: `/products/${p.slug}` })),
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Our Team", href: "/about/team" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
    { label: "Request a Demo", href: "/request-a-demo" },
  ],
  Resources: [
    { label: "Blog", href: "/blog" },
    { label: "Projects", href: "/projects" },
    { label: "Reports", href: "/reports" },
  ],
};

export const legalNav = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Accessibility", href: "/accessibility" },
];

export const accentClasses: Record<Accent, { tint: string; text: string; solid: string }> = {
  blue: { tint: "bg-tint-blue", text: "text-brand-blue", solid: "bg-brand-blue" },
  red: { tint: "bg-tint-red", text: "text-brand-red", solid: "bg-brand-red" },
  yellow: { tint: "bg-tint-yellow", text: "text-[#b07f00]", solid: "bg-brand-yellow" },
  green: { tint: "bg-tint-green", text: "text-brand-green", solid: "bg-brand-green" },
};
