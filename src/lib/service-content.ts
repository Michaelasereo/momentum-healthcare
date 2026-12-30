// Section content for service pages, taken from the hi-fi designs.
// FAQ answers are drafts for Momentum to confirm (they were not in the brief).
import type { QA } from "@/components/sections";

export type HelpItem = { title: string; body?: string; bullets?: string[]; link?: { label: string; href: string } };

export type ServiceContent = {
  overview?: { eyebrow: string; title: string; paragraphs: string[]; note?: string };
  challenges: { eyebrow: string; title: string; intro?: string; items: { title: string; body: string }[] };
  help: { eyebrow: string; title: string; intro?: string; items: HelpItem[] };
  projectsTitle: string;
  projectsMeta: string[];
  statement?: { eyebrow: string; title: string; body?: string };
  faq: QA[];
  cta: { title: string; intro: string; label: string; href: string };
};

export const serviceContent: Record<string, ServiceContent> = {
  "health-digital-marketing": {
    overview: {
      eyebrow: "Overview",
      title: "Healthcare communication done right",
      paragraphs: [
        "We help healthcare brands build visibility, communicate effectively and connect with their audiences through media management, public relations and digital marketing.",
      ],
    },
    challenges: {
      eyebrow: "The challenge",
      title: "Why healthcare brands struggle to be heard",
      items: [
        { title: "Low visibility", body: "Good services go unnoticed when the right audiences never see them." },
        { title: "Unclear messaging", body: "Complex healthcare services are hard to explain simply and accurately." },
        { title: "Inconsistent presence", body: "Irregular content and channels weaken trust in the brand." },
        { title: "Poor client acquisition", body: "Interest does not turn into enquiries, bookings or new clients." },
      ],
    },
    help: {
      eyebrow: "What we offer",
      title: "Media and marketing services for healthcare brands",
      intro: "From social media to AI-driven campaigns, everything your brand needs to reach and convert the right audience.",
      items: [
        { title: "Social Media Management", body: "Planning, posting and community management across your social channels." },
        { title: "B2B and B2C Email Marketing", body: "Email campaigns for partner organisations and for patients and clients." },
        { title: "Website Development and SEO Content Writing", body: "Websites and search-optimised content that bring in organic traffic." },
        { title: "SMS Marketing", body: "Timely SMS campaigns, reminders and updates." },
        { title: "Social Media Ad Creation", body: "Ad creative and paid campaigns that reach the right audience." },
        { title: "AI Digital and Agentic Marketing", body: "AI-powered campaigns and marketing agents that work around the clock." },
      ],
    },
    projectsTitle: "Media work we have delivered",
    projectsMeta: ["Health Digital Marketing", "Health Digital Marketing", "Health Digital Marketing"],
    statement: { eyebrow: "Our approach", title: "Clear, accurate healthcare communication that builds trust." },
    faq: [
      { q: "Which channels do you manage?", a: "Social media, email, SMS, websites and paid advertising. We recommend the mix that fits your audience and goals." },
      { q: "Can you create content for us?", a: "Yes. We plan and produce posts, articles, website copy, graphics and ad creative for healthcare audiences." },
      { q: "Do you run paid advertising campaigns?", a: "Yes. We create the ads, manage the budget and optimise campaigns on the platforms your audience uses." },
      { q: "How do you report on results?", a: "You get regular reports on reach, engagement, enquiries and conversions, with recommendations for the next period." },
    ],
    cta: { title: "Ready to grow your healthcare brand?", intro: "Tell us about your organisation and goals, and we will plan the right media approach.", label: "Discuss a media project", href: "/contact" },
  },
  "digital-health-software-development": {
    overview: {
      eyebrow: "Overview",
      title: "From concept to implementation",
      paragraphs: [
        "Building software for the healthcare industry requires more than a good idea. It takes the right technical expertise, an understanding of healthcare operations and the ability to develop solutions that address real-world challenges.",
        "Whether you are looking to digitise an existing healthcare operation, develop a specialised software product or bring a new healthcare technology idea to life, we help you move from concept to implementation.",
      ],
    },
    challenges: {
      eyebrow: "The challenge",
      title: "Building Healthcare Software Shouldn't Be This Difficult",
      intro: "Healthcare organisations and businesses often face challenges when trying to develop or adopt digital solutions.",
      items: [
        { title: "Finding the Right Development Team", body: "Developers who understand both software engineering and healthcare operations can be hard to find." },
        { title: "Delays and Uncertain Timelines", body: "Poor planning, unclear requirements and communication gaps can delay software projects." },
        { title: "Translating Ideas Into Working Software", body: "Turning an idea into a functional product needs planning, technical expertise and a clear process." },
        { title: "Managing Technical Complexity", body: "Requirements, integrations, testing and deployment can overwhelm organisations without an in-house technical team." },
      ],
    },
    help: {
      eyebrow: "How we help",
      title: "How We Help",
      intro: "We provide software development support that helps healthcare organisations move their digital projects forward without managing every technical detail themselves.",
      items: [
        { title: "Custom Healthcare Software Development", body: "We transform healthcare technology ideas and operational requirements into practical digital solutions." },
        { title: "Healthcare Management Software", body: "Specialised solutions for hospitals, clinics, pharmacies, diagnostic centres, dental practices and other healthcare businesses.", link: { label: "Explore our products", href: "/products" } },
        { title: "Software Planning and Development", body: "We understand your requirements, define project objectives and coordinate the work needed to bring your solution to life." },
        { title: "Implementation and Deployment", body: "We support the steps involved in preparing and deploying digital solutions for use within your organisation." },
      ],
    },
    projectsTitle: "Software we have built",
    projectsMeta: ["Digital Health Software", "Digital Health Software", "Digital Health Software"],
    statement: {
      eyebrow: "Why work with Momentum Healthcare?",
      title: "Healthcare software must address actual operational needs, not just technical requirements.",
      body: "Our healthcare industry understanding shapes every project, from discovery to deployment.",
    },
    faq: [
      { q: "What is the difference between custom software and your ready-made products?", a: "Our products are ready to deploy for common healthcare settings. Custom software is built around your specific workflows when a ready-made product does not fit." },
      { q: "How long does a typical project take?", a: "It depends on scope. Small tools can take a few weeks; larger platforms are delivered in phases over several months. We agree a timeline during planning." },
      { q: "Do you support integrations with existing systems?", a: "Yes. We can integrate with existing records systems, payment providers, laboratory systems and other tools you already use." },
      { q: "Do you provide support after launch?", a: "Yes. We offer maintenance, training and support plans after go-live." },
    ],
    cta: { title: "Have a healthcare software idea?", intro: "Tell us what you want to build and we will help you plan the next step.", label: "Discuss a software project", href: "/contact" },
  },
  "healthcare-consulting": {
    challenges: {
      eyebrow: "The challenge",
      title: "What Challenges Are You Facing?",
      intro: "Managing a healthcare organisation can become overwhelming when the right structures, expertise and resources are not in place.",
      items: [
        { title: "Human Resource and Workforce Challenges", body: "Finding qualified healthcare professionals, managing staff performance, handling recruitment and maintaining an effective workforce can be difficult." },
        { title: "Research and Information Gaps", body: "Organisations often need reliable research to support decisions, develop projects or understand industry developments." },
        { title: "Operational and Strategic Difficulties", body: "Poor planning, inefficient processes and unclear organisational structures can affect performance and growth." },
        { title: "Limited Market Understanding", body: "Without market intelligence and proper data analysis, organisations may miss opportunities or invest in the wrong strategies." },
      ],
    },
    help: {
      eyebrow: "How we help",
      title: "Specialised consulting support across four key areas",
      items: [
        { title: "HR Support", body: "Your people are one of your organisation's most important assets. We help healthcare businesses address workforce challenges and establish better people management practices.", bullets: ["Recruitment and staffing support", "Workforce planning and HR advisory", "Staff management and organisational support", "Improving employee performance and retention"], link: { label: "Explore HR Support", href: "/services/healthcare-consulting/hr-support" } },
        { title: "Medical Research Assistance", body: "Research plays an important role in healthcare innovation, business development and evidence-based decision-making. We support individuals and organisations with their research activities.", bullets: ["Research planning and development", "Literature reviews and information gathering", "Research documentation and structuring", "Data collection and analysis support"], link: { label: "Explore Medical Research Assistance", href: "/services/healthcare-consulting/medical-research-assistance" } },
        { title: "Healthcare Strategy and Operational Consulting", body: "A successful healthcare organisation needs effective systems, clear strategies and well-coordinated operations. We help identify challenges and develop strategies that improve performance.", bullets: ["Healthcare business planning and strategy", "Operational assessment and process improvement", "Organisational structure and management advisory", "Business development and growth strategies"], link: { label: "Explore Strategy and Operations", href: "/services/healthcare-consulting/healthcare-strategy-and-operational-consulting" } },
        { title: "Marketing Intelligence and Data Analytics", body: "We help healthcare organisations gain useful insights into their markets, audiences and business performance, and turn information into decisions.", bullets: ["Market research and intelligence", "Competitor and industry analysis", "Target audience research", "Data interpretation and reporting"], link: { label: "Explore Marketing Intelligence", href: "/services/healthcare-consulting/marketing-intelligence-and-data-analytics" } },
      ],
    },
    projectsTitle: "Consulting work we have delivered",
    projectsMeta: ["HR Support", "Strategy and Operations", "Marketing Intelligence"],
    statement: {
      eyebrow: "Why Work With Momentum Healthcare?",
      title: "We understand the healthcare industry and the operational realities that come with running a healthcare business.",
      body: "Our approach combines industry knowledge, practical guidance and a clear understanding of the challenges healthcare organisations face. Rather than offering generic recommendations, we focus on understanding your needs and identifying practical ways to help your organisation improve and grow.",
    },
    faq: [
      { q: "What types of organisations do you work with?", a: "Hospitals, clinics, pharmacies, diagnostic centres, health startups, NGOs and other healthcare businesses, as well as individual professionals." },
      { q: "How does a consulting engagement start?", a: "With a discovery call to understand your challenges, followed by a proposal that sets out scope, timeline and cost." },
      { q: "Can you support a new healthcare business from setup?", a: "Yes. We support business planning, organisational structure, staffing and operations for new and expanding organisations." },
      { q: "Do you offer one-off research support?", a: "Yes. Research assistance can be a single project or ongoing support." },
    ],
    cta: { title: "Need expert support for your healthcare organisation?", intro: "Let's discuss your challenges and explore how our consulting services can help.", label: "Speak With a Consultant", href: "/contact" },
  },
  "momentum-academy": {
    overview: {
      eyebrow: "Overview",
      title: "More than academic qualifications",
      paragraphs: [
        "The healthcare industry continues to evolve, creating new opportunities and increasing the need for skilled, knowledgeable and well-prepared professionals.",
        "Building a successful career in healthcare also involves practical knowledge, continuous learning, professional guidance and access to the right opportunities. Whether you are starting your career, improving your skills or seeking guidance on your next move, we help you progress with confidence.",
      ],
    },
    challenges: {
      eyebrow: "The challenge",
      title: "Your Career Journey Deserves the Right Support",
      intro: "Many healthcare professionals and aspiring individuals encounter challenges as they build or advance their careers.",
      items: [
        { title: "Career direction", body: "Not knowing which career direction to pursue." },
        { title: "Access to guidance", body: "Limited access to experienced professionals who can provide guidance." },
        { title: "Finding training", body: "Difficulty identifying relevant training and educational opportunities." },
        { title: "Practice gap", body: "A gap between academic knowledge and practical workplace expectations." },
        { title: "Career progression", body: "Challenges navigating professional development and career advancement." },
        { title: "Job access", body: "Limited access to relevant healthcare job opportunities." },
      ],
    },
    help: {
      eyebrow: "How we help",
      title: "How Momentum Academy Helps",
      intro: "We support professional growth through opportunities designed to help individuals learn, develop and navigate their careers.",
      items: [
        { title: "Mentorship and Career Guidance", body: "Having someone who understands your industry and career path can help you make more informed decisions.", bullets: ["Gain direction and clarity about career goals", "Understand opportunities within healthcare", "Receive professional guidance and career advice", "Navigate important career decisions"] },
        { title: "Training and Educational Opportunities", body: "We help connect individuals with learning and educational opportunities that support knowledge development and professional advancement." },
        { title: "Professional Development", body: "We encourage individuals to strengthen their knowledge, build relevant skills and remain prepared for emerging opportunities in healthcare." },
        { title: "Staffing and Career Opportunities", body: "Momentum Academy supports staffing-related initiatives that help bridge the gap between healthcare professionals and relevant opportunities.", link: { label: "View career opportunities", href: "/careers" } },
      ],
    },
    projectsTitle: "Programmes and cohorts",
    projectsMeta: ["Momentum Academy", "Momentum Academy", "Momentum Academy"],
    statement: {
      eyebrow: "Invest in your growth",
      title: "Your professional journey does not have to be a guessing game.",
      body: "With the right guidance, learning opportunities and support, you can make more informed decisions about your future. Momentum Academy is here to support your next step.",
    },
    faq: [
      { q: "Who can join Momentum Academy?", a: "Healthcare students, early-career professionals and experienced practitioners looking to grow or change direction." },
      { q: "Are programmes online or in person?", a: "Both, depending on the programme. Each programme listing says how it is delivered." },
      { q: "How much do programmes cost?", a: "Costs vary by programme. Some mentorship sessions are free; courses are priced individually." },
      { q: "How do I register interest if no course is open?", a: "Send us a message through the contact page and we will let you know when the next programme opens." },
    ],
    cta: { title: "Ready to learn, grow and advance your healthcare career?", intro: "Explore our programmes, or register your interest and we will contact you when the next one opens.", label: "Explore Opportunities", href: "/contact" },
  },
  "medical-tourism": {
    overview: {
      eyebrow: "Overview",
      title: "Focus on your health and well-being",
      paragraphs: [
        "Finding the right hospital or specialist for medical treatment can be challenging, particularly when treatment requires travelling to another country.",
        "From researching hospitals and comparing treatment options to coordinating appointments, arranging travel and navigating an unfamiliar healthcare system, the process can quickly become stressful for patients and their families. Our goal is to make it more organised, convenient and less stressful.",
      ],
    },
    challenges: {
      eyebrow: "The challenge",
      title: "We Understand the Challenges",
      intro: "Seeking medical treatment abroad often comes with questions and uncertainties.",
      items: [
        { title: "Finding the Right Hospital or Specialist", body: "Identifying reputable hospitals and qualified specialists in another country can be difficult." },
        { title: "Navigating Unfamiliar Healthcare Systems", body: "Different countries have different processes, documentation requirements and appointment procedures." },
        { title: "Coordinating Medical Appointments", body: "Communicating with hospitals and organising consultations from another country takes time and effort." },
        { title: "Managing Travel Arrangements", body: "Patients may need to coordinate accommodation, transportation and other logistics around treatment." },
        { title: "Dealing With Uncertainty and Stress", body: "Additional travel and administrative responsibilities place pressure on patients and families." },
      ],
    },
    help: {
      eyebrow: "How we help",
      title: "How Momentum Healthcare Helps",
      intro: "We help take the complexity out of the medical tourism process by providing guidance and coordination at important stages of your journey.",
      items: [
        { title: "Healthcare Provider Connections", body: "We help connect patients with relevant healthcare providers and treatment opportunities based on their needs." },
        { title: "Treatment Enquiries and Appointment Coordination", body: "We support communication and coordination with healthcare providers to help patients explore treatment options and arrange consultations." },
        { title: "Medical Travel Guidance", body: "We help patients understand and prepare for the travel arrangements associated with seeking medical treatment abroad." },
        { title: "Journey Coordination and Patient Support", body: "We help coordinate the stages of the medical tourism process and guide patients on next steps as they prepare for treatment." },
      ],
    },
    projectsTitle: "Patient journeys we have supported",
    projectsMeta: ["Medical Tourism", "Medical Tourism", "Medical Tourism"],
    statement: {
      eyebrow: "Focus on your health",
      title: "Focus on Your Health. Let Us Help With the Coordination.",
      body: "You should not have to navigate every part of an international medical journey alone. With Momentum Healthcare, you have a partner to help you explore healthcare options, connect with providers and coordinate the process more smoothly. Momentum coordinates and guides; it does not provide medical treatment.",
    },
    faq: [
      { q: "Which countries and hospitals do you work with?", a: "We work with a network of partner hospitals and specialists. Tell us the treatment you need and we will share suitable options." },
      { q: "What does Momentum coordinate, and what does it not provide?", a: "We coordinate provider connections, appointments and travel guidance. We do not provide medical treatment or medical advice; that comes from the treating hospital." },
      { q: "How much does coordination cost?", a: "Coordination fees depend on the support you need. We confirm costs before you commit to anything." },
      { q: "How long does the process take?", a: "It depends on the treatment and the hospital's availability. Many journeys can be arranged within a few weeks." },
    ],
    cta: { title: "Looking to access medical treatment abroad?", intro: "Tell us what you need, and let's help you explore your options.", label: "Start Your Medical Tourism Enquiry", href: "/contact" },
  },
};

export const consultingContent: Record<string, { challenge: { title: string; body: string }; supportIntro: string; support: string[] }> = {
  "hr-support": {
    challenge: { title: "Human resource and workforce challenges", body: "Finding qualified healthcare professionals, managing staff performance, handling recruitment and maintaining an effective workforce can be difficult. Without the right HR structures, organisations may struggle with staffing gaps, poor workforce coordination, employee retention and operational inefficiencies." },
    supportIntro: "Whether you are building a new team or improving the management of an existing workforce, we help you make better decisions about your people.",
    support: ["Recruitment and staffing support", "Workforce planning and HR advisory", "Staff management and organisational support", "Guidance on improving employee performance and retention", "Support with developing effective HR structures and processes"],
  },
  "medical-research-assistance": {
    challenge: { title: "Research and information gaps", body: "Healthcare organisations, professionals and businesses often need reliable research to support decisions, develop projects, explore new opportunities or understand industry developments. However, accessing the right research assistance and navigating the research process can be challenging." },
    supportIntro: "We help make the research process more organised, manageable and focused on your objectives.",
    support: ["Research planning and development assistance", "Literature reviews and information gathering", "Research documentation and structuring", "Data collection and analysis support", "Research project assistance"],
  },
  "healthcare-strategy-and-operational-consulting": {
    challenge: { title: "Operational and strategic difficulties", body: "Poor planning, inefficient processes, unclear organisational structures and inadequate management strategies can affect the performance and growth of healthcare businesses. Without the right guidance, organisations may struggle to identify problems and implement sustainable improvements." },
    supportIntro: "From setting up a healthcare business to improving an established organisation, we help you approach your next stage of growth with greater clarity.",
    support: ["Healthcare business planning and strategy", "Operational assessment and process improvement", "Organisational structure and management advisory", "Business development and growth strategies", "Guidance for healthcare startups and expanding organisations"],
  },
  "marketing-intelligence-and-data-analytics": {
    challenge: { title: "Limited market understanding", body: "Understanding your target audience, competitors and the wider healthcare market is essential for making sound business decisions. Without relevant market intelligence and proper data analysis, organisations may miss opportunities or invest in strategies that do not deliver the desired results." },
    supportIntro: "We help turn information into insights that can guide your marketing decisions and business strategies.",
    support: ["Market research and intelligence", "Competitor and industry analysis", "Target audience research", "Marketing performance analysis", "Data interpretation and reporting"],
  },
};

export const consultingShort: Record<string, string> = {
  "hr-support": "Recruitment, workforce planning and better people management practices.",
  "medical-research-assistance": "Research planning, literature reviews, documentation and data analysis support.",
  "healthcare-strategy-and-operational-consulting": "Business planning, operational assessment and growth strategies.",
  "marketing-intelligence-and-data-analytics": "Market research, competitor analysis and data interpretation.",
};

export const consultingFaq = (title: string): QA[] => [
  { q: `How does a ${title.toLowerCase()} engagement start?`, a: "With a discovery call to understand your needs, followed by a proposal that sets out scope, timeline and cost." },
  { q: "Can you support a new healthcare business?", a: "Yes. We work with new, growing and established healthcare organisations." },
  { q: "How long does a typical engagement take?", a: "Anything from a few weeks for a focused project to several months for ongoing advisory support." },
  { q: "Can this be combined with other consulting areas?", a: "Yes. Many clients combine HR, research, strategy and market intelligence support in one engagement." },
];
