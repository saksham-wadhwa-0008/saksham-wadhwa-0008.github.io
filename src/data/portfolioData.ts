export type ProjectCategory =
  | 'All'
  | 'Health & Consumer'
  | 'Client Studio'
  | 'Data & AI'
  | 'Developer Tools';

export interface ImpactMetric {
  value: string;
  label: string;
  detail: string;
}

export interface KadamScreen {
  id: 'today' | 'train' | 'cycle' | 'fuel' | 'health';
  label: string;
  palette: 'ivory' | 'dawn';
  image: string;
  alt: string;
  caption: string;
}

export interface KadamTab {
  id: 'offline-db' | 'vault' | 'ai-proxy' | 'native';
  label: string;
  headline: string;
  summary: string;
  specs: Array<{ key: string; value: string }>;
}

export interface AkmeraClientItem {
  id: string;
  name: string;
  tagline: string;
  commits: string;
  liveUrl?: string;
  image?: string;
  dielineUrl?: string;
  mobileImage?: string;
  stack: string[];
  metrics: string[];
  summary: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  visibility: 'Live Product' | 'Public OSS' | 'Client Delivery' | 'Private Build' | 'Internal OS';
  metricBadge: string;
  summary: string;
  architectureBullets: string[];
  stack: string[];
  image?: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
}

export const SITE_PROFILE = {
  name: 'Saksham Wadhwa',
  title: 'Specialist @ Bain & Company | Founder @ AKMERA Studio & Kadam.health',
  email: 'sakshamwadhwa3959@gmail.com',
  location: 'Gurgaon, India',
  linkedin: 'https://www.linkedin.com/in/saksham-wadhwa-/',
  github: 'https://github.com/saksham-wadhwa-0008',
  website: 'https://saksham-wadhwa-0008.github.io',
  resumePdfUrl: '/Saksham_Wadhwa_Resume.pdf',
  kadamUrl: 'https://kadam.health',
  kriptiUrl: 'https://kriptiweb.vercel.app',
  sqlFrontierUrl: 'https://github.com/saksham-wadhwa-0008/sql-interview-frontier',
  ipoGmpUrl: 'https://github.com/saksham-wadhwa-0008/ipo-gmp-tracker-extension',
} as const;

export const IMPACT_METRICS: ImpactMetric[] = [
  { value: '3.8+ Yrs', label: 'Data & BI Engineering', detail: 'Bain & Company · Gulaq · Deloitte' },
  { value: '2TB+ / $2B+', label: 'BigQuery Warehouse', detail: 'Star Schema Claims & ELT' },
  { value: '99.9% / -30%', label: 'Parity & SLA Speed', detail: 'Automated Anomaly Controls' },
  { value: '1,081', label: 'Kadam Commits', detail: '521 TS/TSX · 59 Invariants' },
  { value: '3x Certified', label: 'Cloud & BI Stack', detail: 'Microsoft · Google Cloud · AWS' },
];

export const KADAM_SCREENS: KadamScreen[] = [
  {
    id: 'today',
    label: 'Today Readiness',
    palette: 'ivory',
    image: '/media/kadam-ivory.webp',
    alt: 'Kadam Today Readiness screen showing 86% recovery and HRV steady signals in Ivory theme',
    caption: 'Ivory Mode: Recovery band, HRV, resting HR, and small physiological signals computed locally.',
  },
  {
    id: 'train',
    label: 'Adaptive Train',
    palette: 'ivory',
    image: '/media/kadam-train.webp',
    alt: 'Kadam Adaptive Training muscle recovery map and custom split',
    caption: 'Interactive front/back muscle readiness map paired with 13,162 cataloged movements.',
  },
  {
    id: 'cycle',
    label: 'Cycle Dawn',
    palette: 'dawn',
    image: '/media/kadam-dawn.webp',
    alt: 'Kadam Cycle Tracking view rendered in warm Dawn palette',
    caption: 'Dawn Mode: Non-alarmist cycle phase prediction and private symptom check-in.',
  },
  {
    id: 'fuel',
    label: 'Indian Fuel',
    palette: 'ivory',
    image: '/media/kadam-fuel.webp',
    alt: 'Kadam Nutrition macros screen backed by ICMR-NIN Indian food database',
    caption: 'Instant offline macro breakdown across 76,279 Indian dishes grounded in ICMR-NIN IFCT 2017.',
  },
  {
    id: 'health',
    label: 'Health Vitals',
    palette: 'ivory',
    image: '/media/kadam-health.webp',
    alt: 'Kadam Health Vitals baseline screen synced via HealthKit and Health Connect',
    caption: 'Multi-source biometric normalization across Apple HealthKit and Android Health Connect.',
  },
];

export const KADAM_ARCHITECTURE_TABS: KadamTab[] = [
  {
    id: 'offline-db',
    label: 'Offline DB',
    headline: '76,279 Indian foods and 13,162 exercises running on-device via SQLite FTS5',
    summary:
      'Most trackers fail Indian kitchens or require cloud round-trips on every meal log. Kadam bundles a compiled SQLite FTS5 food index grounded in ICMR-NIN IFCT 2017 alongside a 13,162-entry exercise library for instant offline search.',
    specs: [
      { key: 'Food Corpus', value: '76,279 entries (kadam_food.db + FTS5)' },
      { key: 'Exercise Library', value: '13,162 structured entries (exercises.json)' },
      { key: 'Unit Integrity', value: 'Kilojoule-to-kcal normalization & tier arbitration' },
      { key: 'Latency Profile', value: 'Sub-millisecond local FTS5 prefix ranking' },
    ],
  },
  {
    id: 'vault',
    label: 'Privacy Vault',
    headline: 'SQLCipher AES-256 + BIP-39 keys with 59 enforced architectural invariants',
    summary:
      'Health records stay encrypted inside an on-device SQLCipher vault protected by @noble/ciphers and @scure/bip39 recovery phrases. Zero synthetic backfill: when today lacks sleep or HRV telemetry, cards present honest null states.',
    specs: [
      { key: 'Encryption Layer', value: 'SQLCipher + @noble/ciphers + @scure/bip39' },
      { key: 'Codebase Scale', value: '521 TS/TSX files (370 core + 151 test suites)' },
      { key: 'Commit Cadence', value: '1,081 commits verified on HEAD' },
      { key: 'Safety Contract', value: '59 invariants in DEFECT_PREVENTION_RULES.md' },
    ],
  },
  {
    id: 'ai-proxy',
    label: 'AI & LoRA',
    headline: 'Stateless Cloudflare Worker failover, deterministic verify.ts, and Apple Silicon LoRA',
    summary:
      'Kadam AI sends only minimal anonymized fact packs through a zero-persistence Cloudflare Worker across 6 upstream LLM providers under strict deadlines, then passes model outputs through verify.ts to reject arithmetic or medical hallucinations.',
    specs: [
      { key: 'Gateway Failover', value: 'Gemini, Groq, Claude, OpenAI, NVIDIA, Custom' },
      { key: 'Verification Gate', value: 'src/ai/verify.ts + emergency red-flag triage' },
      { key: 'Custom Training', value: 'Apple Silicon LoRA fine-tuning (kadam-ai-lab)' },
      { key: 'Privacy Boundary', value: 'Zero DB logs; isolated VAULT vs ACCOUNTS namespaces' },
    ],
  },
  {
    id: 'native',
    label: 'Native App',
    headline: 'React Native 0.86, Expo 57, Skia, Reanimated 4.5, and iOS v1.1.1 in App Store Review',
    summary:
      'Built for 60fps mobile precision with custom Skia canvas charts, Reanimated 4.5 gesture physics, and unified Apple HealthKit / Android Health Connect ingestion.',
    specs: [
      { key: 'Mobile Runtime', value: 'React Native 0.86 + Expo ~57.0.34 + React 19.2' },
      { key: 'Graphics Engine', value: '@shopify/react-native-skia + Reanimated 4.5' },
      { key: 'Release Status', value: 'Live web waitlist (kadam.health) · iOS v1.1.1 in Review' },
      { key: 'Sensor Bridges', value: 'Apple HealthKit + Android Health Connect' },
    ],
  },
];

export const AKMERA_CLIENTS: AkmeraClientItem[] = [
  {
    id: 'kripti',
    name: 'KRIPTI',
    tagline: 'Production D2C Commerce, Custom Stain Lab & Packaging Dieline',
    commits: '100 commits',
    liveUrl: 'https://kriptiweb.vercel.app',
    image: '/media/kripti-packaging.webp',
    dielineUrl: '/media/dieline_kripti_drawer_box.svg',
    stack: ['Next.js 16', 'React 19', 'Drizzle ORM', 'Neon Postgres', 'Cashfree PG', 'Upstash Redis'],
    metrics: ['~1.1s LCP (mobile 4G)', '~0.001 CLS', '~158KB compressed JS', 'Server-side paise checkout'],
    summary:
      'End-to-end digital storefront and physical print-ready box packaging architecture for a natural Rajasthan mehndi brand. Server actions re-price every bag line from PostgreSQL and enforce idempotent Cashfree webhook state transitions.',
  },
  {
    id: 'latana',
    name: 'LA TANA / The Pasta Den',
    tagline: 'Interactive 3D Artisan Takeaway & 20-Slot Nightly Drop Ledger',
    commits: '19 commits',
    image: '/media/latana-home.webp',
    mobileImage: '/media/latana-mobile.webp',
    stack: ['React 19', 'TypeScript', 'Vite 6', 'Three.js / R3F', 'GSAP', 'Tailwind CSS v4'],
    metrics: ['Strict 20-plate nightly cap', 'Interactive slot sequencer (#15-#20)', 'Nocturnal aubergine & vermilion system'],
    summary:
      'Brand-first takeaway storefront engineered with React Three Fiber geometry, GSAP editorial choreography, and a live slot ledger pacing 20 fresh-cooked nightly boxes across pickup windows.',
  },
  {
    id: 'blush',
    name: 'Blush Hair & Beauty',
    tagline: 'Customer Booking Portal + RBAC Salon Staff Operating System',
    commits: '56 commits',
    stack: ['Next.js 16', 'Prisma ORM', 'PostgreSQL', 'NextAuth v5', 'Radix UI', 'Zod'],
    metrics: ['Public booking site at /', 'Role-gated /dashboard portal', 'Full service, stylist & shift schema'],
    summary:
      'Dual-surface salon software uniting public service discovery and customer appointment scheduling with a role-based management dashboard for stylists, inventory, and daily revenue reconciliation.',
  },
  {
    id: 'landmyproject',
    name: 'LandMyProject',
    tagline: 'Automated Client Discovery, Scoping & Outreach Engine',
    commits: '26 commits',
    stack: ['JavaScript', 'Supabase', 'Google Apps Script', 'Netlify Functions'],
    metrics: ['CSV lead digitization pipeline', 'Automated SOW & proposal tracking', 'Zero-bloat intake workflows'],
    summary:
      'Internal studio acquisition blueprint automating SME lead enrichment, structured technical scoping, and delivery handoff pipelines.',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'kadam',
    title: 'Kadam HealthOS',
    subtitle: 'Local-First Personal Health & Performance Intelligence',
    category: 'Health & Consumer',
    visibility: 'Live Product',
    metricBadge: '1,081 commits · iOS v1.1.1',
    summary:
      'Co-founded consumer health OS uniting Recovery, Adaptive Training, Sleep, Cycle Intelligence, and a 76,279-entry offline Indian nutrition database inside an encrypted SQLCipher + BIP-39 vault.',
    architectureBullets: [
      '521 tracked TS/TSX files (370 core + 151 automated test suites) enforcing 59 architectural invariants.',
      '76,279-entry offline SQLite FTS5 Indian food DB grounded in ICMR-NIN IFCT 2017 plus 13,162 exercises.',
      '6-provider Cloudflare Worker AI failover with verify.ts numeric grounding and Apple Silicon LoRA lab.',
      'Live web waitlist at kadam.health and iOS v1.1.1 currently in Apple App Store Review.',
    ],
    stack: ['React Native 0.86', 'Expo 57', 'Skia', 'SQLCipher', 'SQLite FTS5', 'Cloudflare Workers'],
    image: '/media/kadam-ivory.webp',
    liveUrl: 'https://kadam.health',
  },
  {
    id: 'kripti',
    title: 'KRIPTI Storefront & Packaging',
    subtitle: 'AKMERA Client Delivery · D2C Storefront & Print Dieline',
    category: 'Client Studio',
    visibility: 'Live Product',
    metricBadge: '100 commits · ~1.1s LCP',
    summary:
      'Full-stack Next.js 16 D2C commerce engine with custom Stain Lab canvas preview, Neon Postgres + Drizzle ORM, Cashfree PG webhooks, Upstash Redis rate limits, and 350 GSM packaging dieline.',
    architectureBullets: [
      'Playwright CI performance gates enforcing ~1.1s LCP, ~0.001 CLS, and ~158KB compressed JS on throttled 4G.',
      'Integer-paise server-side pricing and idempotent Cashfree payment webhook transitions.',
      'Custom matchbox sleeve + rigid tray physical dieline specification paired with web storytelling.',
    ],
    stack: ['Next.js 16', 'React 19', 'Drizzle ORM', 'Neon Postgres', 'Cashfree PG', 'Upstash Redis'],
    image: '/media/kripti-packaging.webp',
    liveUrl: 'https://kriptiweb.vercel.app',
  },
  {
    id: 'vettic',
    title: 'Vettic Marketplace',
    subtitle: 'AI-Assessed Engineering Hiring ("Hire on Code, Not Resumes")',
    category: 'Data & AI',
    visibility: 'Private Build',
    metricBadge: '370 commits · Docker Sandbox',
    summary:
      'Technical hiring and milestone escrow marketplace scoring candidates on live Monaco editor challenges inside isolated Docker sandboxes, backed by Redis/BullMQ queues and Razorpay escrow.',
    architectureBullets: [
      'Next.js 16 client integrated with Monaco code editor and real-time assessment telemetry.',
      'Express + TypeScript backend orchestrating BullMQ workers, Redis queues, and isolated Docker code runners.',
      'Anthropic Claude and Groq LLM code-rubric scoring paired with Razorpay milestone escrow payouts.',
    ],
    stack: ['Next.js 16', 'Monaco Editor', 'Docker', 'Express', 'PostgreSQL', 'Redis / BullMQ', 'Razorpay'],
    image: '/media/vettic-banner.webp',
  },
  {
    id: 'latana',
    title: 'LA TANA / The Pasta Den',
    subtitle: 'AKMERA Client Delivery · 3D Takeaway Storefront',
    category: 'Client Studio',
    visibility: 'Client Delivery',
    metricBadge: '19 commits · React 19 + R3F',
    summary:
      'Tactile takeaway storefront for a 20-plate-per-night fresh pasta kitchen, featuring React Three Fiber motion, GSAP choreography, and an interactive pickup slot ledger.',
    architectureBullets: [
      'Built on React 19, Vite, Tailwind CSS v4, Three.js / @react-three/fiber, and GSAP.',
      'Real-time 20-slot nightly capacity state tracking pickup windows and sold-out locks.',
    ],
    stack: ['React 19', 'Three.js / R3F', 'GSAP', 'Framer Motion', 'Tailwind CSS v4'],
    image: '/media/latana-home.webp',
  },
  {
    id: 'blush',
    title: 'Blush Hair & Beauty OS',
    subtitle: 'AKMERA Client Delivery · Booking & RBAC Salon Portal',
    category: 'Client Studio',
    visibility: 'Client Delivery',
    metricBadge: '56 commits · NextAuth v5 RBAC',
    summary:
      'Production salon platform pairing public appointment booking with an authenticated staff management dashboard backed by Prisma ORM and PostgreSQL.',
    architectureBullets: [
      'Next.js 16 App Router separating public booking flows from role-guarded /dashboard operations.',
      'Prisma schema modeling stylists, shifts, multi-service appointments, customers, and audit state.',
    ],
    stack: ['Next.js 16', 'Prisma', 'PostgreSQL', 'NextAuth v5', 'Radix UI'],
  },
  {
    id: 'sql-frontier',
    title: 'SQL Interview Frontier',
    subtitle: 'Open-Source BigQuery & T-SQL Practice Arena (22 Challenges)',
    category: 'Developer Tools',
    visibility: 'Public OSS',
    metricBadge: '22 challenges · 6 tracks',
    summary:
      'Zero-dependency Python + SQLite practice arena and deterministic query grader spanning hyperlocal food-tech, healthcare claims reconciliation, SCD Type 2 modeling, and ETL governance.',
    architectureBullets: [
      'Custom SQLite dialect functions (DATE_SUB, DATEADD, DATEDIFF, REGEXP_LIKE) simulating BigQuery and T-SQL locally.',
      'Includes both an interactive browser SQL workspace and a fast headless terminal CLI.',
      'Automated unit test suite verifying dialect helpers, diff diagnostics, and all 22 reference queries.',
    ],
    stack: ['Python 3', 'SQLite 3', 'BigQuery / T-SQL Dialects', 'HTML/JS'],
    repoUrl: 'https://github.com/saksham-wadhwa-0008/sql-interview-frontier',
  },
  {
    id: 'ipo-gmp',
    title: 'IPO GMP Tracker Extension',
    subtitle: 'Manifest V3 Chrome Extension & Advisory Engine',
    category: 'Developer Tools',
    visibility: 'Public OSS',
    metricBadge: '15 Node tests · Manifest V3',
    summary:
      'Browser extension filtering live Indian IPO Grey Market Premium tables above 15%, charting day-by-day GMP trends in SVG modals, and flagging closing-window withdrawal alerts.',
    architectureBullets: [
      'Pure local MV3 execution with zero external CDNs and strict domain-scoped host permissions.',
      '15/15 passing Node test suite covering date parsing, currency normalization, XSS escaping, and advisory precedence.',
    ],
    stack: ['JavaScript', 'Chrome Manifest V3', 'SVG', 'Node Test Runner'],
    repoUrl: 'https://github.com/saksham-wadhwa-0008/ipo-gmp-tracker-extension',
  },
  {
    id: 'healthcare-elt',
    title: 'Healthcare Claims ELT Architecture',
    subtitle: 'Private BigQuery + dbt Claims & Denial Analytics Blueprint',
    category: 'Data & AI',
    visibility: 'Private Build',
    metricBadge: '2TB+ / $2B+ scale pattern',
    summary:
      'Cloud-native ELT pipeline architecture modeling raw CSV claim ingestion through BigQuery staging/clean/mart layers for turnaround time, denial patterns, and 99.9% source-to-target parity.',
    architectureBullets: [
      'Kimball Star Schema dimensional warehouse separating claim revision versions from adjudicated financials.',
      'Automated Python row-level reconciliation and statistical KPI threshold checks.',
    ],
    stack: ['Google BigQuery', 'dbt', 'Python', 'SQL', 'Kimball Star Schema'],
  },
  {
    id: 'sadafitraho',
    title: 'SadaFitRaho / ApexFit',
    subtitle: 'Native SwiftUI Fitness OS & Dynamic Island Workout Timer',
    category: 'Health & Consumer',
    visibility: 'Private Build',
    metricBadge: 'SwiftUI · ActivityKit',
    summary:
      'Native iOS workout tracker built around Push-Pull-Legs splits, 1-tap busy-gym equipment swaps, Swift Charts progression curves, and ActivityKit Dynamic Island live rest timers.',
    architectureBullets: [
      'Dynamic Island and Lock Screen live countdowns via Apple ActivityKit.',
      'Goal-based TDEE nutrition templates across vegetarian, eggetarian, and mixed meal plans.',
    ],
    stack: ['SwiftUI', 'ActivityKit', 'Swift Charts', 'Xcode'],
  },
  {
    id: 'kadam-pulse',
    title: 'Kadam Pulse',
    subtitle: 'Founding Team Operating System & Realtime Sprint Vault',
    category: 'Health & Consumer',
    visibility: 'Internal OS',
    metricBadge: 'Supabase Realtime + RLS',
    summary:
      'Internal team command center built for Kadam co-founders uniting live Kanban sprints, realtime chat, IST/BST timezone awareness, and partitioned document workflows.',
    architectureBullets: [
      'PostgreSQL schema protected by Supabase Row-Level Security and WebSocket subscriptions.',
      'Dual Ivory/Dawn persona theme switcher matching the mobile app token contract.',
    ],
    stack: ['Supabase PostgreSQL', 'Realtime WebSockets', 'Netlify', 'JavaScript'],
  },
  {
    id: 'landmyproject',
    title: 'LandMyProject',
    subtitle: 'AKMERA Studio Tool · Lead Acquisition & Scoping Engine',
    category: 'Client Studio',
    visibility: 'Client Delivery',
    metricBadge: '26 commits · Supabase',
    summary:
      'Lead qualification and outbound workflow system digitizing SME outreach, automated scoping checklists, and client proposal handoff.',
    architectureBullets: [
      'Automated CSV ingestion and outreach sequence tracking backed by Supabase.',
      'Standardized contract, milestone, and UAT delivery blueprints for studio engagements.',
    ],
    stack: ['JavaScript', 'Supabase', 'Google Apps Script', 'Netlify'],
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'bain',
    role: 'Specialist, Corporate Relations - Data Insights',
    organization: 'Bain & Company',
    period: '12/2026 - Present',
    location: 'Gurgaon',
    highlights: [
      'Driving data insights, executive reporting, and corporate relations analytics at Bain & Company.',
      'Bridging governed cloud data pipelines with strategic stakeholder decision-making.',
    ],
  },
  {
    id: 'gulaq',
    role: 'Senior Analyst (BI)',
    organization: 'Gulaq by Estee',
    period: '04/2026 - 12/2026',
    location: 'Gurgaon',
    highlights: [
      'Built the organization\'s first Business Intelligence ecosystem from 0-to-1 with unified event governance and analytics-ready master tables.',
      'Engineered Python (Pandas, NumPy) and Google Cloud Run ETL migrations moving legacy SIMS data cleanly into Google BigQuery.',
      'Integrated Salesforce Marketing Cloud cohort and behavioral segmentation pipelines for targeted customer campaigns.',
      'Deployed executive Looker Studio conversion funnels, DAU/WAU/MAU telemetry, and feature adoption forecasts.',
    ],
  },
  {
    id: 'deloitte',
    role: 'Data Analyst / BI Engineer',
    organization: 'Deloitte USI',
    period: '02/2023 - 04/2026',
    location: 'Bengaluru',
    highlights: [
      'Centralized 2TB+ enterprise claims, enrollment, and provider streams ($2B+ claims) into Google BigQuery Kimball Star Schema models.',
      'Maintained 99.9% reporting accuracy via automated Python + SQL row-level reconciliation and statistical outlier alerting.',
      'Re-engineered SSIS and Python pipelines and tuned T-SQL / SQL queries to cut end-to-end runtime by 30%.',
      'Delivered 50+ self-service Power BI, Looker Studio, and Tableau dashboards for 200+ stakeholders, cutting manual reporting effort by 40%.',
    ],
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'JAIN University',
    period: '2023 - 2025',
    location: 'Bengaluru, India',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'REVA University',
    period: '2019 - 2022',
    location: 'Bengaluru, India',
  },
];

export const CERTIFICATIONS: string[] = [
  'Microsoft Certified: Power BI Data Analyst Associate',
  'Google Associate Cloud Engineer',
  'AWS Certified Solutions Architect - Associate',
];

export const CORE_SKILL_GROUPS: Array<{ title: string; items: string[] }> = [
  {
    title: 'Data Warehousing & Cloud',
    items: ['Google BigQuery', 'SQL / T-SQL', 'Star Schema Modeling', 'GCP (Cloud Run)', 'AWS', 'dbt', 'Apache Airflow', 'SSIS'],
  },
  {
    title: 'Analytics, Python & AI Systems',
    items: ['Python (Pandas, NumPy, Matplotlib, Scikit-Learn)', 'Cohort & Funnel Analytics', 'Anomaly & Parity Checks', 'Cloudflare Workers AI', 'Apple Silicon LoRA', 'LLM Prompt Automation'],
  },
  {
    title: 'BI & Growth Engineering',
    items: ['Power BI (DAX, Power Query)', 'Looker Studio', 'Tableau', 'Salesforce Marketing Cloud', 'Event Governance', 'KPI / SLA Frameworks'],
  },
  {
    title: 'Product & Application Stack',
    items: ['TypeScript', 'React 19', 'Next.js 16', 'React Native 0.86 / Expo 57', 'PostgreSQL', 'Prisma / Drizzle ORM', 'SQLite FTS5 / SQLCipher', 'SwiftUI'],
  },
];
