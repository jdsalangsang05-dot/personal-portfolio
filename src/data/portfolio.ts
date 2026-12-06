export const PROFILE = {
  name: "Jhon Drhy M. Salangsang",
  shortName: "Jhon Drhy",
  monogram: "JD",
  handle: "Drhylicious",
  role: "Lead & Full-Stack Developer",
  tagline:
    "Architecting resilient mobile applications, database-enforced backends, and tactile digital products built for real-world scale.",
  location: "Boac, Marinduque, Philippines",
  coordinates: "13.4463° N, 121.8400° E",
  availability: "Open to Full-Stack Roles & Collaborations",
  email: "jd.salangsang05@gmail.com",
  resumePath: "/resume/Jhon_Drhy_M_Salangsang_Resume.pdf",
  socials: [
    {
      label: "GitHub",
      handle: "@jdsalangsang05-dot",
      href: "https://github.com/jdsalangsang05-dot",
    },
    {
      label: "LinkedIn",
      handle: "jhon-drhy-m-salangsang",
      href: "https://www.linkedin.com/in/jhon-drhy-m-salangsang-8784b3449",
    },
    {
      label: "Instagram",
      handle: "@drhylicious",
      href: "https://www.instagram.com/drhylicious?lqvp=MWRnYmw2MmhnZmxmNw==",
    },
    {
      label: "TikTok",
      handle: "@drhylicious",
      href: "https://www.tiktok.com/@drhylicious",
    },
    {
      label: "Facebook",
      handle: "Jhon Drhy",
      href: "https://www.facebook.com/share/1CoFDAw2R7/",
    },
  ],
  bio: [
    "I’m an Information Technology undergraduate at Marinduque State University focused on engineering full-stack software where clean UI meets uncompromising backend integrity.",
    "As Lead & Full-Stack Developer on SAGANA, I architected a 4-role agricultural cooperative platform spanning Flutter, Supabase, PostgreSQL RLS/RPCs, and serverless Edge Functions — designing every workflow around reliability, offline resilience, and security.",
    "Outside production systems, I explore creative technology through Unity, Blender, and modern web engineering under my personal handle Drhylicious.",
  ],
  languages: [
    { name: "Filipino", level: "Native" },
    { name: "English", level: "Conversational" },
  ],
} as const;

export interface SaganaRoleView {
  id: "manager" | "officer" | "farmer" | "buyer";
  label: string;
  badge: string;
  headline: string;
  summary: string;
  screenshot: string;
  screenshotAlt: string;
  capabilities: string[];
  securityNote: string;
}

export const SAGANA = {
  name: "SAGANA",
  subtitle: "Agriculture Marketplace & Farm Management System",
  role: "Lead & Full-Stack Developer",
  type: "Academic Capstone — Production Architecture",
  repoUrl: "https://github.com/Drhylicious/SAGANA",
  icon: "/images/sagana/sagana-icon.png",
  summary:
    "A multi-role mobile ecosystem uniting farmers, cooperative managers, officers, and buyers into a single synchronized platform for harvest tracking, perishable shelf-life inventory, cooperative loans, supply chain movements, and direct marketplace trade.",
  problem:
    "Local agricultural cooperatives often manage harvests, inventory batches, capital shares, loan schedules, and buyer orders across fragmented paper ledgers and informal chat threads — leading to stock discrepancies, missed loan repayments, spoiled produce, and poor price visibility.",
  solution:
    "SAGANA replaces manual coordination with a role-isolated Flutter mobile platform backed by PostgreSQL Row-Level Security, atomic RPC transactions, offline-first Hive/SQLite sync, and 7 Deno Edge Functions for automated loan maintenance, push notifications, and scheduled broadcasts.",
  metrics: [
    { value: "470+", label: "Dart Source Modules", detail: "Layered core, data, routes & presentation" },
    { value: "164", label: "Automated Tests", detail: "Unit, widget & business-rule regression suites" },
    { value: "7", label: "Edge Functions", detail: "Serverless auth, push, loan & broadcast jobs" },
    { value: "4", label: "Role Portals", detail: "Manager, Officer, Farmer & Buyer RBAC" },
  ],
  stack: [
    "Flutter",
    "Dart",
    "Supabase",
    "PostgreSQL",
    "Row-Level Security",
    "Edge Functions",
    "Hive & SQLite",
    "Firebase FCM",
    "GoRouter",
    "EN / TL Localization",
  ],
  roles: [
    {
      id: "manager",
      label: "Manager",
      badge: "ADMIN RBAC",
      headline: "Cooperative Command & Financial Oversight",
      summary:
        "Executive dashboard surfacing overdue loans, low-stock alerts, pending member verifications, cooperative sales metrics, capital share adjustments, and calendar scheduling.",
      screenshot: "/images/sagana/role-manager.png",
      screenshotAlt: "SAGANA Manager Dashboard showing priorities and cooperative performance",
      capabilities: [
        "Real-time cooperative KPIs & seasonal participation tracking",
        "Member verification, account governance & capital share ledger",
        "Program approvals, outcome decisions & audit accountability logs",
      ],
      securityNote: "Manager-exclusive SQL RPC guards & strict session integrity",
    },
    {
      id: "officer",
      label: "Officer",
      badge: "OPERATIONS",
      headline: "Supply Chain, Inventory & Program Execution",
      summary:
        "Operational control center for tracking every incoming harvest return and outgoing program distribution across Source → Program → Purchase → Consumer stages.",
      screenshot: "/images/sagana/supply-chain.png",
      screenshotAlt: "SAGANA Supply Chain Management showing incoming and outgoing movements",
      capabilities: [
        "End-to-end supply chain movement ledger (Cards & Table modes)",
        "Scheduled broadcast announcements with live push preview",
        "Reference price management & cooperative stock verification",
      ],
      securityNote: "Scoped staff RLS policies separating operational vs. admin actions",
    },
    {
      id: "farmer",
      label: "Farmer",
      badge: "OFFLINE-FIRST",
      headline: "Field-Ready Harvests, Shelf Life & Yield Analytics",
      summary:
        "Designed for rural connectivity: log harvests, monitor batch shelf-life countdowns, publish marketplace listings within cooperative price bands, and sync cleanly when back online.",
      screenshot: "/images/sagana/farmer-home.png",
      screenshotAlt: "SAGANA Farmer Home showing monthly yield, sync status, and market rates",
      capabilities: [
        "Live Online/Offline sync engine via Hive & SQLite persistence",
        "Batch shelf-life & spoilage tracking (Available / Reserved / Sold)",
        "Farm performance analytics, loans & cooperative program enrollment",
      ],
      securityNote: "Database-enforced stock reservation guards prevent double-selling",
    },
    {
      id: "buyer",
      label: "Buyer",
      badge: "MARKETPLACE",
      headline: "Transparent Local Produce Marketplace",
      summary:
        "Clean consumer storefront featuring verified cooperative produce, transparent market rate references, pickup or delivery checkout flows, and live order tracking.",
      screenshot: "/images/sagana/role-buyer.jpg",
      screenshotAlt: "SAGANA Buyer Marketplace product detail for SP3 Agriculture Cooperative",
      capabilities: [
        "Direct farm-to-buyer browsing with cooperative origin verification",
        "Live reference market price boards with historical trend visibility",
        "Atomic checkout engine with pickup/delivery fee computation",
      ],
      securityNote: "Transactional checkout RPCs guarantee exact stock deduction",
    },
  ] satisfies SaganaRoleView[],
  architecturePillars: [
    {
      index: "01",
      title: "Database-Enforced Business Integrity",
      description:
        "Critical rules — stock deductions, reservation holds, loan overpayment guards, shelf-life expiration sync, and single-active-session lockouts — are enforced directly in PostgreSQL RPCs and triggers rather than trusting client state alone.",
      tags: ["PostgreSQL RPCs", "RLS Policies", "Atomic Transactions"],
    },
    {
      index: "02",
      title: "Serverless Automation via Edge Functions",
      description:
        "Seven Supabase Edge Functions orchestrate daily loan maintenance, scheduled cooperative broadcasts, Firebase push delivery, custom email verification, contact validation, and geocoding proxies.",
      tags: ["Deno / TypeScript", "Firebase FCM", "Scheduled Jobs"],
    },
    {
      index: "03",
      title: "Offline-Capable Field Architecture",
      description:
        "Built for agricultural environments with intermittent signal. Combines Hive, SQLite, connectivity listeners, and an explicit Sync status engine so farmers retain visibility and avoid duplicate submissions.",
      tags: ["Hive", "SQLite", "Connectivity Sync"],
    },
    {
      index: "04",
      title: "Bilingual UX & Verification Discipline",
      description:
        "Supports full English and Tagalog localization (`l10n`), interactive map pinning (`flutter_map` + `geolocator`), PDF report generation, and 164 automated Flutter tests covering cross-role workflows.",
      tags: ["EN / TL l10n", "164 Automated Tests", "PDF & Maps"],
    },
  ],
  gallery: [
    {
      src: "/images/sagana/trio-overview.jpg",
      title: "Multi-Role Mobile Ecosystem",
      caption: "Farmer Home, Buyer Marketplace, and Manager Dashboard side by side.",
      wide: true,
    },
    {
      src: "/images/sagana/farmer-inventory.png",
      title: "Batch Inventory & Shelf-Life Engine",
      caption: "Tracks Available, Reserved, and Sold stock alongside real-time shelf-life countdowns.",
      wide: false,
    },
    {
      src: "/images/sagana/broadcast.png",
      title: "Scheduled Broadcast Studio",
      caption: "Targeted cooperative announcements with live notification preview and delivery scheduling.",
      wide: false,
    },
    {
      src: "/images/sagana/analytics.png",
      title: "Farm Performance Analytics",
      caption: "Time-filtered yield, revenue, expense, and net profit metrics across all selling channels.",
      wide: true,
    },
    {
      src: "/images/sagana/buyer-marketplace.jpg",
      title: "Marketplace & Reference Pricing",
      caption: "Browse listings, inspect cooperative origin details, and compare public market rates.",
      wide: true,
    },
    {
      src: "/images/sagana/manager-calendar.png",
      title: "Executive Dashboard & Cooperative Calendar",
      caption: "Unified calendar tracking BOD meetings, loan due dates, harvests, and cooperative programs.",
      wide: true,
    },
    {
      src: "/images/sagana/context-dfd.png",
      title: "System Context Architecture (DFD)",
      caption: "High-level data flow between Farmers, Buyers, Cooperative Staff, and SAGANA core services.",
      wide: true,
    },
  ],
} as const;

export const CAPABILITIES = [
  {
    id: "mobile",
    index: "01",
    title: "Mobile & Cross-Platform Systems",
    description:
      "End-to-end production Flutter applications engineered with layered clean architecture, offline persistence, localization, and responsive mobile UX.",
    skills: ["Flutter", "Dart", "GoRouter", "Hive & SQLite", "Firebase FCM", "EN / TL Localization"],
    span: "md:col-span-7",
    featured: true,
  },
  {
    id: "backend",
    index: "02",
    title: "Backend, Databases & Security",
    description:
      "Schema modeling, Row-Level Security, atomic SQL RPCs, triggers, and serverless Edge Functions built to keep data consistent under real-world edge cases.",
    skills: ["Supabase", "PostgreSQL", "SQL / RPCs", "RLS & RBAC", "Edge Functions", "Auth & Session Guards"],
    span: "md:col-span-5",
    featured: false,
  },
  {
    id: "web",
    index: "03",
    title: "Modern Web & Interactive UI",
    description:
      "Type-safe React and Next.js interfaces with fluid motion choreography, responsive architectural grids, and Vercel deployment pipelines.",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Responsive Design"],
    span: "md:col-span-5",
    featured: false,
  },
  {
    id: "craft",
    index: "04",
    title: "Engineering Quality, Security & Creative Tech",
    description:
      "Automated testing discipline, cybersecurity fundamentals, AI-assisted engineering workflows, and 3D/interactive exploration.",
    skills: ["Automated Testing", "Git & GitHub", "Cisco Cybersecurity", "Java", "Unity", "Blender"],
    span: "md:col-span-7",
    featured: false,
  },
] as const;

export const EDUCATION = [
  {
    period: "2023 — Present",
    institution: "Marinduque State University",
    credential: "Bachelor of Science in Information Technology",
    detail: "Focusing on full-stack software engineering, database systems, and mobile architecture.",
  },
  {
    period: "Graduated 2023",
    institution: "Marinduque Midwest College",
    credential: "Senior High School — STEM Strand",
    detail: "Science, Technology, Engineering, and Mathematics track.",
  },
  {
    period: "Graduated 2021",
    institution: "Marinduque Midwest College",
    credential: "Junior High School",
    detail: "Foundational academic program.",
  },
] as const;

export const CERTIFICATIONS = [
  {
    date: "Dec 2025",
    issuer: "SoloLearn",
    title: "Java Intermediate & Introduction to Java",
    category: "Programming",
  },
  {
    date: "Nov 2025",
    issuer: "Cisco Networking Academy",
    title: "Junior Cybersecurity Analyst Career Track",
    detail: "Intro to Cybersecurity, Endpoint Security, Network Defense & Cyber Threat Management",
    category: "Security",
  },
  {
    date: "Feb 2024",
    issuer: "Cisco Networking Academy",
    title: "Operating Systems Basics",
    category: "Systems",
  },
] as const;
