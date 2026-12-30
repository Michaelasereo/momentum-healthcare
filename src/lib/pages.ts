// Hero copy for every static route, taken from the hi-fi designs.
// Used by page intros, metadata and the sitemap.

export type PageCopy = { path: string; title: string; eyebrow?: string; headline: string; intro?: string };

export const servicePages: Record<string, PageCopy> = {
  "health-digital-marketing": {
    path: "/services/health-digital-marketing",
    title: "Health Digital Marketing",
    eyebrow: "Health Digital Marketing",
    headline: "Helping healthcare brands reach more, connect better and grow faster.",
    intro:
      "We help healthcare organisations and brands improve their visibility, communicate their value and connect with their target audiences through strategic media management, content and targeted advertising.",
  },
  "digital-health-software-development": {
    path: "/services/digital-health-software-development",
    title: "Digital Health Software Development",
    eyebrow: "Digital Health Software Development",
    headline: "Turn Your Healthcare Technology Ideas Into Working Solutions.",
    intro:
      "At Momentum Healthcare, we bring healthcare knowledge and software development expertise together to help organisations build and deploy digital health solutions.",
  },
  "healthcare-consulting": {
    path: "/services/healthcare-consulting",
    title: "Healthcare Consulting",
    eyebrow: "Healthcare Consulting",
    headline: "Helping Healthcare Organisations Work Smarter and Grow Stronger",
    intro:
      "Running a healthcare organisation comes with responsibilities that go far beyond patient care. From managing people and daily operations to making strategic decisions, conducting research and staying competitive, healthcare businesses need the right expertise and support to thrive.",
  },
  "momentum-academy": {
    path: "/services/momentum-academy",
    title: "Momentum Academy",
    eyebrow: "Momentum Academy",
    headline: "Building Skills. Developing Careers. Empowering Healthcare Professionals.",
    intro:
      "Momentum Academy is committed to supporting healthcare professionals and aspiring individuals through learning, mentorship and career development opportunities.",
  },
  "medical-tourism": {
    path: "/services/medical-tourism",
    title: "Medical Tourism",
    eyebrow: "Medical Tourism",
    headline: "Access Quality Healthcare Beyond Borders, Without the Stress of Managing It Alone.",
    intro:
      "At Momentum Healthcare, we help simplify the medical tourism journey by connecting patients with healthcare providers and supporting the coordination involved in accessing medical treatment beyond their home country.",
  },
};

export const consultingPages: Record<string, PageCopy> = {
  "hr-support": {
    path: "/services/healthcare-consulting/hr-support",
    title: "HR Support",
    eyebrow: "Healthcare Consulting",
    headline: "Your people are one of your organisation's most important assets.",
    intro: "We help healthcare businesses address workforce challenges and establish better people management practices.",
  },
  "medical-research-assistance": {
    path: "/services/healthcare-consulting/medical-research-assistance",
    title: "Medical Research Assistance",
    eyebrow: "Healthcare Consulting",
    headline: "Research support for evidence-based healthcare decisions.",
    intro:
      "Research plays an important role in healthcare innovation, business development and evidence-based decision-making. We provide research assistance to individuals and organisations that need support with their research activities.",
  },
  "healthcare-strategy-and-operational-consulting": {
    path: "/services/healthcare-consulting/healthcare-strategy-and-operational-consulting",
    title: "Healthcare Strategy and Operational Consulting",
    eyebrow: "Healthcare Consulting",
    headline: "Effective systems, clear strategies and well-coordinated operations.",
    intro:
      "A successful healthcare organisation needs more than a good idea. We work with healthcare businesses to identify operational challenges, assess existing processes and develop strategies that support improved performance.",
  },
  "marketing-intelligence-and-data-analytics": {
    path: "/services/healthcare-consulting/marketing-intelligence-and-data-analytics",
    title: "Marketing Intelligence and Data Analytics",
    eyebrow: "Healthcare Consulting",
    headline: "Turn information into insights that guide your decisions.",
    intro:
      "Making business decisions without understanding your market can be costly. We help healthcare organisations gain useful insights into their markets, audiences and business performance.",
  },
};

export const productIntros: Record<string, string> = {
  "multi-specialist-hospital":
    "A digital healthcare management solution designed to support the operations and clinical workflows of multi-specialist hospitals.",
  "dental-emr": "A specialised electronic medical records solution for dental practices and dental healthcare providers.",
  "pharmacy-management":
    "Stock, purchasing and sales management for retail pharmacies, wholesale distributors and pharmacy chains.",
  "gym-and-spa-management": "Memberships, bookings and payments for gyms, fitness centres, spas and wellness facilities.",
  "physiotherapy-emr":
    "Patient records, assessments and treatment plans for physiotherapy clinics and rehabilitation centres.",
  "occupational-health":
    "Employee health records, medical surveillance and HSE workflows for employers, occupational health providers and occupational medicine teams.",
};

/** Every static, indexable route (used by sitemap.ts and llms.txt). */
export const staticPaths = [
  "/",
  "/about",
  "/about/team",
  "/services",
  ...Object.values(servicePages).map((p) => p.path),
  ...Object.values(consultingPages).map((p) => p.path),
  "/products",
  ...Object.keys(productIntros).map((s) => `/products/${s}`),
  "/blog",
  "/projects",
  "/reports",
  "/careers",
  "/careers/other-companies",
  "/contact",
  "/request-a-demo",
  "/privacy-policy",
  "/cookie-policy",
  "/accessibility",
];
