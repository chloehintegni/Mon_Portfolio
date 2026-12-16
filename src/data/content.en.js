// English mirror of content.js — same shape, translated text only.
// Names, emails, links, dates, and tech stack names stay identical.

export const profile = {
  name: "Chloé Hintegni",
  title: "Full-stack React\u00A0/\u00A0Node.js Developer",
  location: "Porto-Novo, Benin",
  tagline:
    "I build complete web applications, from the Node.js\u00A0backend to the React\u00A0interface, with a real eye for the details that make the difference.",
  bio: "Full-stack developer, I pay close attention to how a problem is framed before solving it: identifying the real cause rather than patching a symptom. Holder of a Professional Degree in Software Architecture (ESGIS Benin), I recently completed my apprenticeship at RightCom, where I contributed to the frontend of a SaaS product used in production. I'm currently interning at Afreak, an accounting firm, where I build full-stack accounting applications, working daily with AI coding assistants. I'm now looking for an opportunity to keep growing alongside an experienced team, on projects with real impact.",
  email: "hintegnijeannemarie@gmail.com",
  phone: "+229 01 54 91 96 45",
  whatsapp: "+229 01 40 54 26 21",
  github: "https://github.com/JeanneMarieHINTEGNI",
  linkedin: "https://www.linkedin.com/in/jeanne-marie-hintegni-b88277319/",
}

export const skills = {
  "Front-end": ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "React-Bootstrap", "Tailwind CSS"],
  Mobile: ["React Native (Expo)"],
  "Back-end & API": ["Node.js", "Express", "Python / FastAPI", "Laravel", "REST API / Axios", "Parse-Server"],
  Databases: ["PostgreSQL", "Supabase", "SQL Server", "MySQL"],
  "AI for development": ["Claude Code", "Codex", "OpenCode"],
  Tools: ["Git & GitHub", "Docker", "Bun", "Canva"],
}

export const projects = [
  {
    id: "inventaire",
    featured: true,
    name: "Accounting Inventory Platform",
    role: "Internship — Afreak",
    stack: ["Next.js", "React Native (Expo)", "TypeScript", "Supabase", "PostgreSQL", "Turborepo"],
    description:
      "Web and mobile platform that supports an accounting firm's on-site inventory audits at its clients. I build the Fixed Assets module: importing the asset register from Excel with an error report, printable PDF labels, on-site asset scanning with condition and photo from the mobile app (which works offline), then results and the end-of-audit report.",
    summary:
      "Fixed Assets module of a web + mobile inventory platform: Excel register import, PDF labels, offline on-site scanning, audit report.",
    link: null,
  },
  {
    id: "lafia",
    featured: true,
    name: "Lafia — portable health record",
    role: "Personal project",
    stack: ["React", "TypeScript", "Python", "FastAPI", "Ed25519", "CBOR"],
    description:
      "An emergency medical summary fits in a signed QR card that a caregiver can read without any network. Every read is logged before the summary is shown and patients can see who accessed their record; invalid cards, or cards signed by a revoked badge, are rejected thanks to a signed trust registry. The format is implemented in both TypeScript and Python, with cross-tests that keep the two identical.",
    summary:
      "Emergency medical summary on a signed QR card (Ed25519), readable offline, with access log and trust registry.",
    demo: "https://lafia-1nkp.vercel.app",
    link: "https://github.com/JeanneMarieHINTEGNI/LAFIA",
  },
  {
    id: "cast",
    featured: true,
    name: "Security Equipment E-commerce",
    role: "Freelance project",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Docker"],
    description:
      "Bilingual FR/EN site for a distributor of video surveillance, access control, alarm and fire detection equipment in the Central African Republic: searchable catalog, cart and checkout, quote requests with tracking, certified partner area and trainings, plus a full back office (products, orders, quotes, content, users, emailing). The API is tested against a dedicated database and CI checks color contrast (WCAG).",
    summary:
      "Bilingual e-commerce site + full back office (products, orders, quotes, partners, emailing); tested Express API.",
    link: null,
  },
  {
    id: "righttime",
    featured: true,
    name: "RightTime",
    role: "Frontend contribution — RightCom",
    stack: ["React", "TypeScript", "React-Bootstrap", "Parse Cloud Code", "i18next"],
    description:
      "SaaS scheduling and appointment management platform that I worked on as part of the frontend team: user role management (RBAC), contextual breadcrumb navigation, FR/EN internationalization, bug fixes on calendar and localization modules.",
    summary:
      "Appointment SaaS: user roles (RBAC), breadcrumbs, FR/EN i18n, calendar and localization fixes.",
    link: null,
  },
  {
    id: "paie",
    name: "Benin/Togo Payroll Simulator",
    role: "Personal project",
    stack: ["React", "Node.js"],
    description:
      "Payroll simulation app implementing local tax and social rules, with a versioned calculation engine, simulation history, and result export.",
    summary: "Local tax and social rules, versioned calculation engine, history and export.",
    link: "https://github.com/JeanneMarieHINTEGNI/Projet_soutenance",
  },
  {
    id: "budget",
    name: "Budget Afrique",
    role: "Personal project",
    stack: ["React", "TypeScript", "Supabase", "React-Bootstrap"],
    description:
      "Budget tracking app: user account, expenses by category, balance, alerts before going over budget, history and a per-category spending chart.",
    summary: "Expense tracking by category, over-budget alerts, history and charts.",
    link: null,
  },
  {
    id: "deco",
    name: "Event Decoration Shop",
    role: "Personal project — my business",
    stack: ["React", "TypeScript", "Supabase", "React-Bootstrap"],
    description:
      "Website for my decoration business with two journeys: individuals pick a decor for their wedding, christening or birthday, and decorators rent professional equipment. Cart, checkout and direct contact via WhatsApp.",
    summary: "Two journeys (individuals / decorators), equipment rental, cart, checkout and WhatsApp.",
    link: null,
  },
  {
    id: "voyages",
    academic: true,
    name: "Travel Management",
    role: "Academic project",
    stack: ["Laravel"],
    description:
      "Destination catalog, bookings, customer management, authentication, and admin dashboard.",
    summary: "Destinations, bookings, customers, authentication, dashboard.",
    link: null,
  },
  {
    id: "commandes",
    academic: true,
    name: "Order Management",
    role: "Academic project",
    stack: ["Laravel"],
    description:
      "CRUD for products and categories, cart and order validation, role management (admin/client), and order status tracking.",
    summary: "Products, cart, admin/client roles, order tracking.",
    link: null,
  },
  {
    id: "inscription",
    academic: true,
    name: "Online Registration",
    role: "Academic project",
    stack: ["Laravel"],
    description:
      "Application forms with option-based search, admin area, application validation, and data export.",
    summary: "Applications, admin area, validation, export.",
    link: null,
  },
]

export const experience = [
  {
    company: "Afreak",
    role: "Full-stack Developer Intern",
    period: "Since Sep. 2026",
    details:
      "Ongoing internship at an accounting firm: I build the company's internal applications, frontend and backend, all centered on accounting. I work daily with AI coding assistants, which lets me deliver my tasks about three times faster, and I've learned to bring AI into every step of development.",
    stack: ["React", "TypeScript", "Node.js", "Claude Code", "Codex", "OpenCode"],
  },
  {
    company: "RightCom Benin",
    role: "Front-end Developer Intern",
    period: "Mar. 2026 – Jun. 2026",
    details:
      "Second internship: contributed to the frontend of RightCom's products (including RightTime), using React-Bootstrap and integrating Parse-Server / Parse Cloud Code on the frontend side.",
    stack: ["React", "React-Bootstrap", "Parse-Server", "Parse Cloud Code"],
  },
  {
    company: "RightCom Benin",
    role: "Front-end Developer Intern",
    period: "Oct. 2025 – Nov. 2025",
    details:
      "First internship: learned React while consuming REST APIs via Axios, React-Bootstrap, Bun, and responsive design across screen sizes.",
    stack: ["React", "REST API", "Axios", "Bun", "React-Bootstrap"],
  },
  {
    company: "BASIA SARL",
    role: "Developer Intern",
    period: "Feb. 2025 – Apr. 2025",
    details: "Learned and worked with SQL Server.",
    stack: ["SQL Server"],
  },
]

export const education = [
  {
    title: "Professional Degree in Software Architecture",
    school: "ESGIS Benin",
    year: "2025",
  },
  {
    title: "Scientific Baccalaureate, Series D",
    school: "",
    year: "2021 – 2022",
  },
]

// CV-only data (scripts/build-cv.mjs)
export const cv = {
  // Short version of the bio, so the CV fits on one page
  summary:
    "Full-stack developer, I look for the real cause of a problem before solving it. Holder of a Professional Degree in Software Architecture (ESGIS Benin), I completed two frontend internships at RightCom on a SaaS product used in production, and I'm currently interning at Afreak, an accounting firm, where I build web and mobile applications working daily with AI coding assistants. I'm looking for an opportunity to keep growing alongside an experienced team.",
  languages: [
    { name: "French", level: "fluent" },
    { name: "English", level: "beginner" },
  ],
  qualities: ["Adaptability", "Team spirit"],
  interests: ["Music", "Event decoration"],
}
