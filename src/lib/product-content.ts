// Product page content from the hi-fi designs. Workflow steps and feature lists
// are marked "to be validated with Momentum" in the designs; FAQ answers are drafts.
import type { QA } from "@/components/sections";

export type ProductContent = {
  audience: string;
  roles: { title: string; body: string }[];
  features?: string[];
  workflowTitle: string;
  workflow: string[];
  faq: QA[];
};

export const productContent: Record<string, ProductContent> = {
  "multi-specialist-hospital": {
    audience: "Built for multi-specialist hospitals and larger healthcare facilities",
    roles: [
      { title: "Front desk and administration", body: "Patient administration, appointments and billing in one place." },
      { title: "Clinical teams", body: "Clinical records, plus laboratory and radiology workflows." },
      { title: "Hospital management", body: "Reporting, pharmacy and inventory, and user and department management." },
    ],
    // From emr.momentumhealthcare.org/solution (Dec 2026).
    features: [
      "Patient registration and records",
      "Appointments and queue management",
      "Admissions, wards and beds",
      "Clinical notes and ICD-10 coding",
      "Laboratory and radiology orders and results",
      "Pharmacy, e-prescribing and inventory",
      "Billing and revenue cycle",
      "NHIS, HMO and corporate claims",
      "Patient portal and messaging",
      "Reports and analytics",
      "Multi-branch support",
      "Offline mode with automatic sync",
    ],
    workflowTitle: "One connected journey across the hospital",
    workflow: ["Register the patient", "Book the appointment", "Record the consultation", "Order lab and radiology tests", "Bill and report"],
    faq: [
      { q: "How long does implementation take?", a: "Most hospitals go live in phases over a few weeks, depending on the number of departments and how much data needs migrating." },
      { q: "Can it work with our existing lab and radiology systems?", a: "Yes, we can integrate with existing laboratory and imaging systems. We confirm the details during implementation planning." },
      { q: "Is training provided for our staff?", a: "Yes. Every implementation includes role-based training for front desk, clinical and management staff." },
      { q: "How is patient data kept secure?", a: "Access is role-based, activity is logged and data is encrypted in transit and at rest, in line with the Nigeria Data Protection Act." },
      { q: "Can we start with some departments first?", a: "Yes. Many hospitals start with registration, appointments and billing, then add clinical departments." },
    ],
  },
  "dental-emr": {
    audience: "Built for dental hospitals, clinics and practices",
    roles: [
      { title: "Front desk", body: "Appointments, recalls and billing in one place." },
      { title: "Dentists and clinicians", body: "Dental charting, treatment plans and patient records." },
      { title: "Practice managers", body: "Follow-ups, reporting and day-to-day operations." },
    ],
    features: ["Patient records", "Dental charting", "Treatment plans", "Appointments", "Billing", "Imaging links", "Recalls and follow-ups"],
    workflowTitle: "From booking to follow-up",
    workflow: ["Book the appointment", "Record and chart", "Plan the treatment", "Bill the patient", "Schedule the recall"],
    faq: [
      { q: "Can we link our dental imaging?", a: "Yes. X-rays and DICOM images can be linked to the patient record and viewed alongside the chart." },
      { q: "How are recalls and follow-ups handled?", a: "The system schedules recalls automatically and reminds the front desk and patients when they are due." },
      { q: "How long does setup take?", a: "Most practices are set up within one to two weeks, including data migration and training." },
      { q: "Is training provided for our staff?", a: "Yes. We train your front desk, clinicians and managers on the parts of the system they use." },
    ],
  },
  "pharmacy-management": {
    audience: "Built for retail pharmacies, wholesale distributors and pharmacy chains",
    roles: [
      { title: "Counter and sales staff", body: "Fast point-of-sale and product lookup." },
      { title: "Inventory managers", body: "Stock, batch and expiry tracking across locations." },
      { title: "Owners and managers", body: "Purchasing, suppliers and sales reporting." },
    ],
    features: ["Product catalogue", "Stock and inventory", "Purchasing", "Sales and point of sale", "Batch and expiry tracking", "Supplier management", "Reporting"],
    workflowTitle: "From purchase order to sale",
    workflow: ["Order from suppliers", "Receive and batch stock", "Sell at the counter", "Track expiry", "Report on sales"],
    faq: [
      { q: "Does it support retail and wholesale in one system?", a: "Yes. You can run retail counter sales and wholesale orders from the same system with separate pricing." },
      { q: "Can we manage several branches?", a: "Yes. Stock, transfers and sales can be managed and reported across all your locations." },
      { q: "How is expiry tracking handled?", a: "Stock is tracked by batch, and the system flags items approaching expiry so you can act early." },
      { q: "Which payment methods are supported?", a: "Cash, card, transfer and other common methods. We confirm the payment providers during setup." },
    ],
  },
  "gym-and-spa-management": {
    audience: "Built for gyms, fitness centres, spas and wellness facilities",
    roles: [
      { title: "Reception", body: "Check-ins, bookings and payments." },
      { title: "Trainers and therapists", body: "Class, session and staff schedules." },
      { title: "Owners and managers", body: "Memberships, packages and reporting." },
    ],
    features: ["Memberships", "Class and session scheduling", "Bookings", "Customer records", "Packages", "Payments", "Staff scheduling", "Reporting"],
    workflowTitle: "From sign-up to renewal",
    workflow: ["Sign up the member", "Book a class or session", "Check in", "Take payment", "Renew the membership"],
    faq: [
      { q: "Can members book online?", a: "Yes. Members can book classes and sessions online, and reception sees every booking in real time." },
      { q: "Which payment options are supported?", a: "Card, transfer and cash, with recurring billing for memberships." },
      { q: "Can we sell packages?", a: "Yes. Create session bundles, spa packages and membership tiers with their own pricing." },
      { q: "How are staff schedules managed?", a: "Trainers' and therapists' schedules are linked to bookings, so double-bookings are avoided." },
    ],
  },
  "physiotherapy-emr": {
    audience: "Built for physiotherapy clinics, rehabilitation centres and practices",
    roles: [
      { title: "Physiotherapists", body: "Assessments, treatment plans and progress notes." },
      { title: "Front desk", body: "Appointment scheduling and billing." },
      { title: "Clinic managers", body: "Outcome tracking and reporting." },
    ],
    features: ["Patient records", "Assessments", "Treatment plans", "Appointment scheduling", "Progress notes", "Billing", "Outcome tracking"],
    workflowTitle: "From assessment to outcome",
    workflow: ["Book the session", "Assess the patient", "Plan the treatment", "Record progress", "Track outcomes"],
    faq: [
      { q: "Can we use our own assessment templates?", a: "Yes. We can set up your clinic's assessment forms and outcome measures." },
      { q: "How is progress tracked?", a: "Progress notes and outcome scores are recorded each session and shown as a timeline on the patient record." },
      { q: "Is training provided?", a: "Yes. We train physiotherapists, front desk staff and managers during setup." },
      { q: "Can patients book online?", a: "Online booking can be enabled so patients choose an available session themselves." },
    ],
  },
  "occupational-health": {
    audience: "Built for employers, occupational health providers and HSE teams",
    roles: [
      { title: "Occupational health clinicians", body: "Assessments, surveillance and fitness-for-work decisions." },
      { title: "HSE teams", body: "Incident management and reporting." },
      { title: "HR and management", body: "Workforce health reporting with role-based access." },
    ],
    features: ["Employee health records", "Medical surveillance", "Fitness-for-work workflows", "Occupational health assessments", "HSE and incident management", "Reporting", "Role-based access"],
    workflowTitle: "From pre-employment to ongoing surveillance",
    workflow: ["Pre-employment assessment", "Fitness-for-work decision", "Routine surveillance", "Log incidents", "Report on workforce health"],
    faq: [
      { q: "How is employee health data kept private?", a: "Clinical details are only visible to authorised clinicians. Employers see fitness-for-work outcomes, not medical records." },
      { q: "Who can see which records?", a: "Access is role-based: clinicians, HSE officers and HR each see only what their role needs." },
      { q: "Does it cover HSE incidents?", a: "Yes. Incidents can be logged, investigated and reported alongside workforce health data." },
      { q: "Can we report across sites?", a: "Yes. Reports can be run per site or across your whole organisation." },
    ],
  },
};

export const docsResources = [
  { title: "User guide", body: "Step-by-step instructions for every module.", action: "Open" },
  { title: "Implementation overview", body: "How setup and data migration work.", action: "Open" },
  { title: "Training resources", body: "Sessions and materials for your staff.", action: "Open" },
  { title: "Product brochure", body: "A PDF summary to share with your team.", action: "Download" },
];

export const productFit: [string, string][] = [
  ["Multi-specialist hospitals and larger healthcare facilities", "multi-specialist-hospital"],
  ["Dental hospitals, clinics and practices", "dental-emr"],
  ["Retail pharmacies, wholesale distributors and pharmacy chains", "pharmacy-management"],
  ["Gyms, fitness centres, spas and wellness facilities", "gym-and-spa-management"],
  ["Physiotherapy clinics, rehabilitation centres and practices", "physiotherapy-emr"],
  ["Employers, occupational health providers and HSE teams", "occupational-health"],
];
