export const profile = {
  name: "Marwen Valeroso",
  firstName: "Marwen",
  initials: "MV",
  role: "AI & Software Engineer",
  email: "marwenvaleroso@gmail.com",
  location: "Butuan City, Philippines",
  timezone: "GMT+8",
  cv: "/download/marwen-valeroso-resume-2026.pdf",
  summary:
    "Specializing in Node.js, REST APIs, and PostgreSQL — I design reliable backend architectures and full-stack web & mobile products, pairing disciplined engineering with AI-assisted workflows to ship cleaner software faster.",
};

export const coreTechnologies = [
  "Node.js",
  "PostgreSQL",
  "REST APIs",
  "Next.js",
  "Laravel",
  "Django",
  "Flutter",
  "AI Engineering",
];

export const socials = [
  { label: "GitHub", handle: "@mavaleroso", href: "https://github.com/mavaleroso" },
  {
    label: "LinkedIn",
    handle: "marwen-valeroso",
    href: "https://www.linkedin.com/in/marwen-valeroso-b86b02135/",
  },
  {
    label: "Facebook",
    handle: "marwen.valeroso",
    href: "https://www.facebook.com/marwen.valeroso/",
  },
  {
    label: "Instagram",
    handle: "@mreawn_vlrsaeoo",
    href: "https://www.instagram.com/mreawn_vlrsaeoo/",
  },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "capabilities", label: "Expertise" },
  { id: "journey", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

export const stats = [
  { value: 7, suffix: "+", label: "Years of experience" },
  { value: 13, suffix: "+", label: "Projects delivered" },
  { value: 6, suffix: "+", label: "Years at DSWD" },
];

export const capabilities = [
  {
    key: "backend",
    index: "01",
    title: "Backend & API Engineering",
    body: "API-driven applications and backend services built on Node.js and REST — integrating internal systems, third-party APIs and payment gateways with clean, maintainable code.",
    tags: ["Node.js", "REST APIs", "System integration", "Payment gateways"],
  },
  {
    key: "data",
    index: "02",
    title: "Database Engineering",
    body: "PostgreSQL and MySQL schemas, query optimization and data management for systems that handle sensitive financial records.",
    tags: ["PostgreSQL", "MySQL", "SQL"],
  },
  {
    key: "apps",
    index: "03",
    title: "Web & Mobile Development",
    body: "Custom web and mobile applications tailored to client requirements, from first prototype to production support.",
    tags: ["Next.js", "Laravel", "Flutter"],
  },
  {
    key: "ai",
    index: "04",
    title: "AI-Assisted Engineering",
    body: "I use AI models as an everyday engineering tool — exploring unfamiliar code, drafting and refactoring, writing tests and reviewing changes — while I stay accountable for architecture, correctness and security.",
    tags: ["AI pair programming", "Code review", "Testing", "Documentation"],
  },
];

export const stack = {
  "Backend & Data": [
    "Node.js",
    "REST APIs",
    "PostgreSQL",
    "MySQL",
    "SQL",
    "Laravel",
    "Django",
    "CodeIgniter",
  ],
  "Frontend & Mobile": ["Next.js", "React", "Vue", "Tailwind CSS", "Flutter"],
  "Languages & Tools": [
    "JavaScript",
    "PHP",
    "Python",
    "Dart",
    "Java",
    "Git",
    "DevOps tooling",
    "AI coding assistants",
  ],
};

export const journey = [
  {
    period: "Sep 2024 — Present",
    title: "Computer Programmer III",
    place: "DSWD Field Office Caraga",
    badge: "Current Role",
    points: [
      "Design, develop and maintain web applications and backend systems that support government operations.",
      "Build and integrate RESTful APIs for internal and external system communication.",
      "Manage PostgreSQL/MySQL databases, including query optimization and data management.",
    ],
    kind: "work",
  },
  {
    period: "Jan 2024 — Dec 2024",
    title: "Fullstack Web & Mobile Developer",
    place: "CRESCODE",
    badge: "Client Delivery",
    points: [
      "Designed, developed and maintained custom web and mobile applications for clients.",
      "Built scalable backend services and REST APIs, integrating third-party APIs and payment gateways.",
    ],
    kind: "work",
  },
  {
    period: "Jan 2020 — Aug 2024",
    title: "Computer Maintenance Technologist II",
    place: "DSWD Field Office Caraga",
    badge: "Systems & Data",
    points: [
      "Administered the Accounting Information System, keeping it available, secure and reliable.",
      "Generated and validated financial and operational reports for management decisions.",
      "Managed user accounts, system access and security controls for sensitive financial data.",
    ],
    kind: "work",
  },
  {
    period: "2015 — 2019",
    title: "BS Information Technology, Major in Programming",
    place: "Father Saturnino Urios University",
    badge: "Education",
    points: ["Built Codenect, a game that teaches programming fundamentals, as a student project."],
    kind: "edu",
  },
] as const;

export type ProjectGroup = "All" | "Systems" | "Web Apps" | "Mobile & AI";

export type Project = {
  name: string;
  category: string;
  tags: string[];
  domain: string;
  group: Exclude<ProjectGroup, "All">;
  featured?: boolean;
  description: string;
  cover: string;
  images: string[];
  github?: string;
  link?: string;
  portrait?: boolean;
};

const range = (dir: number, n: number) =>
  Array.from({ length: n }, (_, i) => `/work/${dir}/${i + 1}.png`);

export const projects: Project[] = [
  {
    name: "INFIMOS v2 — Integrated Financial Monitoring System",
    category: "React 19 · Laravel 12 · TypeScript",
    tags: ["React", "Laravel", "TypeScript", "Inertia.js", "Tailwind CSS", "MySQL"],
    domain: "Government Finance",
    group: "Systems",
    featured: true,
    description:
      "Unified DSWD Caraga financial management platform for SAA allotment control, QR-routed disbursement vouchers, UACS double-entry accounting, check issuance, and COA-compliant reporting.",
    cover: "/work/9.png",
    images: range(9, 7),
  },
  {
    name: "TRANSSITS v2 — Transportation & Support Services",
    category: "React 19 · Laravel 12 · TypeScript",
    tags: ["React", "Laravel", "TypeScript", "Inertia.js", "Socket.IO", "MySQL"],
    domain: "Government Fleet Ops",
    group: "Systems",
    featured: true,
    description:
      "Next-generation DSWD Caraga fleet and travel operations system covering city-proper and out-of-town requests, trip monitoring, travel calendars, fuel card billing, and purchase order fund balancing.",
    cover: "/work/11.png",
    images: range(11, 7),
  },
  {
    name: "SIMS v2 — Supplies Inventory Management System",
    category: "React · Laravel 11 · TypeScript",
    tags: ["React", "Laravel", "TypeScript", "Inertia.js", "Tailwind CSS", "MySQL"],
    domain: "Supply & Logistics",
    group: "Systems",
    featured: true,
    description:
      "Full-stack supply inventory platform for DSWD Caraga unifying fiscal-year stock monitoring, incoming receipts, RIS/STF/MDRC issuances, inter-office transfers, UACS analytics, and Stock Ledger Card generation.",
    cover: "/work/10.png",
    images: range(10, 7),
  },
  {
    name: "GSATS — General Services Assistance Tracking",
    category: "React 19 · Laravel 12 · TypeScript",
    tags: ["React", "Laravel", "TypeScript", "Inertia.js", "Radix UI", "MySQL"],
    domain: "General Services",
    group: "Systems",
    description:
      "Centralized DSWD General Services platform managing the 13-step RFTA lifecycle across maintenance, renovation, and engineering requests with SLA deadline alerts, document attachments, and full audit trails.",
    cover: "/work/12.png",
    images: range(12, 6),
  },
  {
    name: "GRIP v2 — Gender Resource Information Pool",
    category: "Vue 3 · Laravel 11 · Inertia.js",
    tags: ["Vue", "Laravel", "Inertia.js", "Tailwind CSS", "DomPDF", "MySQL"],
    domain: "GAD Information System",
    group: "Systems",
    description:
      "Regional Gender and Development platform for DSWD Caraga streamlining GAD planning and budgeting (GPB), accomplishment reporting, GMEF assessment scoring, knowledge products, and role-based access.",
    cover: "/work/13.png",
    images: range(13, 6),
  },
  {
    name: "Accounting Reporting System",
    category: "React · Django",
    tags: ["React", "Django", "Financial Reporting"],
    domain: "Government Finance",
    group: "Systems",
    featured: true,
    description:
      "Consolidates accounting reports from the main system into a single, reliable reporting layer.",
    cover: "/work/3.png",
    images: range(3, 5),
    github: "https://github.com/mavaleroso/ars-web",
  },
  {
    name: "Vehicle Tracking System",
    category: "Vue · Laravel",
    tags: ["Vue", "Laravel", "Fleet Ops"],
    domain: "Government Operations",
    group: "Systems",
    featured: true,
    description:
      "Replaced DSWD General Services' manual tracking and monitoring of vehicles and travel funds.",
    cover: "/work/4.png",
    images: range(4, 13),
    github: "https://bitbucket.org/mavaleroso/gstracking",
  },
  {
    name: "Hospital Pharmacy Inventory",
    category: "Django",
    tags: ["Django", "POS", "Inventory"],
    domain: "Healthcare",
    group: "Systems",
    description:
      "Inventory management for medical supplies, with point-of-sale features that generate invoices.",
    cover: "/work/7.png",
    images: range(7, 13),
    github: "https://github.com/mavaleroso/bcdh_pos",
  },
  {
    name: "Clinic Appointment System",
    category: "Vue · Laravel",
    tags: ["Vue", "Laravel", "Scheduling"],
    domain: "University Healthcare",
    group: "Web Apps",
    description: "Appointment booking for a university clinic, with a companion mobile app.",
    cover: "/work/6.png",
    images: range(6, 2),
    github: "https://bitbucket.org/mavaleroso/csu_clinic_appt",
  },
  {
    name: "Fuel Points System",
    category: "Flutter",
    tags: ["Flutter", "Dart", "Mobile Rewards"],
    domain: "Retail Mobile",
    group: "Mobile & AI",
    description:
      "Mobile rewards app where customers accumulate and redeem points on fuel purchases.",
    cover: "/work/8.png",
    images: range(8, 5),
    github: "https://github.com/gemarkalmacen/cbrfuel_mobile",
    portrait: true,
  },
  {
    name: "Codenect",
    category: "CodeIgniter",
    tags: ["CodeIgniter", "PHP", "EdTech"],
    domain: "Interactive Learning",
    group: "Web Apps",
    description: "A web game that teaches programming basics and fundamentals through play.",
    cover: "/work/2.png",
    images: range(2, 10),
    github: "https://github.com/mavaleroso/codenect",
  },
  {
    name: "Developer Portfolio v2",
    category: "Next.js 16 · React 19 · GSAP",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP"],
    domain: "Personal Web",
    group: "Web Apps",
    description:
      "This redesigned developer portfolio featuring GSAP scroll animations, interactive project filtering, and a full-screen screenshot lightbox.",
    cover: "/work/14.png",
    images: range(14, 4),
    github: "https://github.com/mavaleroso/my-portfolio-v2",
  },
  {
    name: "Developer Portfolio v1",
    category: "Next.js",
    tags: ["Next.js", "React", "UI Craft"],
    domain: "Personal Web",
    group: "Web Apps",
    description: "The previous version of this site, built with React and Next.js.",
    cover: "/work/1.png",
    images: range(1, 1),
    github: "https://github.com/mavaleroso/my-portfolio",
  },
];
