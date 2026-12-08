import type {
  CertificateRecord,
  DocumentRecord,
  EducationRecord,
  HackathonLeadershipRecord,
  PortfolioSnapshot,
  ProfileRecord,
  ProjectRecord,
  SiteSettingsRecord,
  SkillGroupRecord,
} from "@/types/portfolio";

const SEED_TIMESTAMP = "2026-12-07T00:00:00.000Z";

export const VERIFIED_PROFILE: ProfileRecord = {
  id: "00000000-0000-0000-0000-000000000001",
  name: "Sushant Nirate",
  headline:
    "Information Technology Student | Software Developer | AI/ML Enthusiast",
  hero_intro:
    "I build practical web applications, Python tools, and AI-assisted workflows that turn messy real-world problems into reliable software.",
  cta_card_blurb:
    "B.Tech IT student building across Django, React, Python desktop tools, and applied machine learning.",
  location: "Mumbai, Maharashtra",
  profile_image_url: "/images/sushant-campus.jpg",
  beyond_tech_title: "Beyond Technology",
  beyond_tech_bio:
    "Curious about how systems, teams, and ideas come together beyond the terminal. Add personal notes, hobbies, or stories here before publishing.",
  beyond_tech_published: false,
  updated_at: SEED_TIMESTAMP,
};

export const VERIFIED_PROJECTS: ProjectRecord[] = [
  {
    id: "00000000-0000-0000-0000-000000000101",
    slug: "authvalidator",
    title: "AuthValidator",
    context: "Smart India Hackathon 2025",
    project_type: "Academic Document Verification Web Platform",
    summary:
      "A web platform for verifying academic documents using OCR, Django REST APIs, and SHA-256 integrity hashing.",
    problem:
      "Manual verification of academic documents is slow and vulnerable when records cannot be cross-checked quickly against trusted database entries.",
    solution:
      "AuthValidator extracts document data with OCR, validates extracted fields against a SQL database via Django REST APIs, and uses SHA-256 hashing to support document integrity inside a responsive React and Tailwind CSS interface.",
    user_flow: [
      "Upload academic document through the React interface",
      "Extract structured text fields using OCR",
      "Validate extracted fields via Django REST APIs against SQL records",
      "Verify document integrity using SHA-256 hashing",
      "Display verification outcome (Verified or Fake/Suspicious)",
    ],
    tech_stack: [
      "Python",
      "Django REST Framework",
      "SQL",
      "OCR",
      "SHA-256",
      "React",
      "Tailwind CSS",
    ],
    implementation_details: [
      "Django REST APIs validate extracted information against a SQL database.",
      "SHA-256 hashing supports document integrity.",
      "React and Tailwind CSS power the responsive frontend interface.",
      "Provides verification outputs such as Verified or Fake/Suspicious.",
    ],
    outcome:
      "Developed for Smart India Hackathon 2025 as an end-to-end academic document verification prototype.",
    repo_url: null,
    live_url: null,
    cover_image_url: null,
    cursor_color: "#47BEAE",
    sort_order: 1,
    status: "published",
    review_note: null,
    media: [],
    updated_at: SEED_TIMESTAMP,
  },
  {
    id: "00000000-0000-0000-0000-000000000102",
    slug: "focusguard",
    title: "FocusGuard",
    context: "Hackathon Project",
    project_type: "AI-Powered Productivity & Focus Desktop Application",
    summary:
      "A local-first Python and PyQt5 desktop application for managing focus sessions, detecting blocked apps in real time, and generating ML-based insights.",
    problem:
      "Maintaining deep focus on a desktop workstation is difficult without real-time distraction guardrails and private, on-device feedback on session patterns.",
    solution:
      "FocusGuard delivers a local-first PyQt5 desktop experience combining live process monitoring with psutil, SQLite session & streak tracking, matplotlib analytics, and scikit-learn focus recommendations.",
    user_flow: [
      "Start a timed focus session and define blocked desktop apps in PyQt5",
      "Monitor running applications in real time using psutil",
      "Detect and flag blocked applications during active focus sessions",
      "Persist streaks, gamification progress, and logs in local SQLite",
      "Review matplotlib charts and scikit-learn focus recommendations",
    ],
    tech_stack: [
      "Python",
      "PyQt5",
      "SQLite",
      "psutil",
      "matplotlib",
      "scikit-learn",
    ],
    implementation_details: [
      "Python and PyQt5 desktop application for managing focus sessions and tracking productivity.",
      "Real-time application monitoring and blocked-app detection.",
      "Streak tracking, gamification, and analytics using SQLite, psutil, and matplotlib.",
      "Machine-learning-based focus insights and personalized recommendations using scikit-learn.",
      "Local-first architecture storing session data directly on the user's machine.",
    ],
    outcome:
      "Built as a hackathon project demonstrating local-first desktop monitoring combined with applied machine learning insights.",
    repo_url: null,
    live_url: null,
    cover_image_url: null,
    cursor_color: "#DFAC45",
    sort_order: 2,
    status: "published",
    review_note: null,
    media: [],
    updated_at: SEED_TIMESTAMP,
  },
  {
    id: "00000000-0000-0000-0000-000000000107",
    slug: "swasthsathi",
    title: "SwasthSathi",
    context: "Team Coding Nitrates • Health AI",
    project_type: "AI Health Monitoring & Risk Assessment Platform",
    summary:
      "Real-time autonomous health monitoring system with WebSocket vitals streaming, ML + Claude AI risk scoring, 3-tier emergency escalation, and explainable clinical reasoning.",
    problem:
      "Tracking live patient vitals (heart rate, SpO2, temperature, HRV, and respiratory rate) without personalized baselines and tiered escalation makes early anomaly detection slow and noisy.",
    solution:
      "SwasthSathi pairs a React 18, Vite, Tailwind CSS, Zustand, and Recharts monitoring dashboard with an Express + WebSocket backend, custom ML prediction engine (logistic regression, Bayesian correction, and rule scoring), Claude Sonnet reasoning with offline local fallback, and SQLite audit logging.",
    user_flow: [
      "Stream live vital signs over WebSocket (/ws/vitals) or wearable CSV ingestion",
      "Calibrate a rolling 20-reading personalized baseline and 5-reading directional trends",
      "Run autonomous 3-second risk analysis via ML prediction models and Claude Sonnet (with offline fallback)",
      "Visualize radial risk gauge (0–10), live vital area charts, and streaming reasoning",
      "Trigger Yellow (≥4.0), Orange (≥6.0), or Red (≥8.0) escalation tiers with cooldowns and CSV audit export",
    ],
    tech_stack: [
      "React 18",
      "Vite",
      "Tailwind CSS",
      "Zustand",
      "Recharts",
      "Node.js",
      "Express",
      "WebSocket (ws)",
      "SQLite",
      "Anthropic Claude API",
    ],
    implementation_details: [
      "Node.js Express + WebSocket (/ws/vitals) backend with SQLite persistence, Helmet, CORS, and rate limiting.",
      "Autonomous 3-second agent loop using Zustand to stream character-by-character clinical reasoning and feature weights.",
      "ML prediction engine combining feature engineering, logistic regression, Bayesian probability correction, and rule-based fallback.",
      "3-tier emergency escalation (Yellow, Orange, Red) with cooldowns, critical overlay modal, anomaly demo scenarios, and Twilio SMS service.",
    ],
    outcome:
      "Working full-stack health monitoring platform with interactive live dashboard, backend ML Jest tests, and offline-capable clinical rule fallback.",
    repo_url: "https://github.com/Sush2307/Swastasathi",
    live_url: null,
    cover_image_url: null,
    cursor_color: "#DE6D3E",
    sort_order: 3,
    status: "published",
    review_note: null,
    media: [],
    updated_at: SEED_TIMESTAMP,
  },
  {
    id: "00000000-0000-0000-0000-000000000108",
    slug: "infomed",
    title: "InfoMed (GovHealth-SLM)",
    context: "Healthcare Data & SLM Platform",
    project_type: "Evidence-Grounded Small Language Model & Analytics",
    summary:
      "Evidence-grounded Small Language Model and FastAPI analytics platform indexing 1,180,313 official Indian healthcare records across 778 indicators with 3-tier hybrid routing.",
    problem:
      "General-purpose LLMs frequently hallucinate Indian public health statistics or mix up state averages with district-level figures across large government survey datasets.",
    solution:
      "InfoMed pairs a React 18, TypeScript, Tailwind CSS, and Recharts frontend with a FastAPI backend using precomputed inverted-index retrieval, automated numerical grounding validation, clinical safety abstention, and 3-tier routing across OpenRouter, a QLoRA fine-tuned Qwen3-1.7B adapter, and a deterministic fact engine.",
    user_flow: [
      "Ask healthcare questions or filter by state, district, indicator, and survey source in Chat, Explorer, Dashboard, or Workspace",
      "Execute sub-4 ms inverted-index retrieval across 1,180,313 NFHS-5, HMIS, AHS, and Hospital Directory records",
      "Enforce clinical safety abstention for medical advice queries and missing-data abstention for unrecorded scopes",
      "Route synthesis across OpenRouter NVIDIA Nemotron, hosted Qwen3-1.7B QLoRA, or Deterministic Evidence Provider",
      "Cross-check numerical outputs against retrieved rows and render clean prose, Recharts visuals, and supporting evidence tables",
    ],
    tech_stack: [
      "Python",
      "FastAPI",
      "React 18",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "Recharts",
      "Pandas",
      "NumPy",
      "Qwen3-1.7B (QLoRA)",
      "OpenRouter",
    ],
    implementation_details: [
      "Indexes 1,180,313 records across 778 canonical healthcare indicators covering 28 States, 8 UTs, and 700+ Districts.",
      "Precomputed inverted-index groupby lookups cut average query time from 704.12 ms to 2.52 ms (279x faster; up to 881x on multi-filter lookups).",
      "3-tier ModelService router with circuit breaker, numerical grounding verification, and 100% uptime deterministic fallback.",
      "Includes 4-bit QLoRA training script (train_qwen_qlora.py), Schemes explorer (PM-JAY, JSY, PMMVY), and 16-category held-out accuracy audit.",
    ],
    outcome:
      "Passed 16/16 held-out healthcare QA benchmark categories in the repository audit suite (run_held_out_accuracy_audit.py), with included IEEE paper documentation.",
    repo_url: "https://github.com/Sush2307/InfoMed",
    live_url: null,
    cover_image_url: null,
    cursor_color: "#47BEAE",
    sort_order: 4,
    status: "published",
    review_note: null,
    media: [],
    updated_at: SEED_TIMESTAMP,
  },
];

export const VERIFIED_SKILLS: SkillGroupRecord[] = [
  {
    id: "00000000-0000-0000-0000-000000000201",
    category: "Programming Languages",
    items: ["Python", "C", "Java"],
    sort_order: 1,
    status: "published",
    updated_at: SEED_TIMESTAMP,
  },
  {
    id: "00000000-0000-0000-0000-000000000202",
    category: "Web Development",
    items: ["HTML5", "React.js", "Node.js"],
    sort_order: 2,
    status: "published",
    updated_at: SEED_TIMESTAMP,
  },
  {
    id: "00000000-0000-0000-0000-000000000203",
    category: "Database",
    items: ["MySQL", "MongoDB"],
    sort_order: 3,
    status: "published",
    updated_at: SEED_TIMESTAMP,
  },
  {
    id: "00000000-0000-0000-0000-000000000204",
    category: "AI / ML",
    items: ["Machine Learning", "Deep Learning"],
    sort_order: 4,
    status: "published",
    updated_at: SEED_TIMESTAMP,
  },
];

export const VERIFIED_EDUCATION: EducationRecord[] = [
  {
    id: "00000000-0000-0000-0000-000000000301",
    institution: "University of Mumbai — Vidyalankar Institute of Technology",
    degree: "Bachelor of Technology",
    field: "Information Technology",
    period: "2024–2028",
    grade: "CGPA: 9.1/10",
    highlights: null,
    sort_order: 1,
    status: "published",
    updated_at: SEED_TIMESTAMP,
  },
  {
    id: "00000000-0000-0000-0000-000000000302",
    institution: "Kendriya Vidyalaya Ambernath, Mumbai",
    degree: "CBSE Class XII",
    field: "Science (PCM + Computer Science)",
    period: "2023–2024",
    grade: null,
    highlights: null,
    sort_order: 2,
    status: "published",
    updated_at: SEED_TIMESTAMP,
  },
  {
    id: "00000000-0000-0000-0000-000000000303",
    institution: "Kendriya Vidyalaya Southern Command, Pune",
    degree: "CBSE Class X",
    field: null,
    period: "2021–2022",
    grade: null,
    highlights: null,
    sort_order: 3,
    status: "published",
    updated_at: SEED_TIMESTAMP,
  },
];

export const VERIFIED_HACKATHONS_LEADERSHIP: HackathonLeadershipRecord[] = [
  {
    id: "00000000-0000-0000-0000-000000000401",
    kind: "hackathon",
    title: "Smart India Hackathon (SIH) 2025",
    role: "Developer",
    period: "2025",
    description:
      "Developed AuthValidator, a document-verification platform using OCR, Django REST APIs, and secure hashing techniques.",
    details: [
      "OCR document extraction and SQL database cross-checking",
      "SHA-256 hashing for document integrity",
      "React and Tailwind CSS verification interface",
    ],
    media_url: null,
    sort_order: 1,
    status: "published",
    review_note: null,
    updated_at: SEED_TIMESTAMP,
  },
  {
    id: "00000000-0000-0000-0000-000000000402",
    kind: "hackathon",
    title: "Innov-77 — 24-Hour Hackathon",
    role: "Team Sprint Developer",
    period: "February 2026",
    description:
      "Built a Hospital Workflow Optimization Agent to predict patient inflow and optimize doctor and bed allocation.",
    details: [
      "Worked in a 24-hour team sprint to design and prototype an AI-driven hospital-management solution",
    ],
    media_url: null,
    sort_order: 2,
    status: "published",
    review_note: null,
    updated_at: SEED_TIMESTAMP,
  },
  {
    id: "00000000-0000-0000-0000-000000000403",
    kind: "leadership",
    title: "Technical Council Member",
    role: "Technical Council Member",
    period: "College Technical Council",
    description:
      "Organized coding competitions and workshops with a focus on teamwork and event coordination.",
    details: [
      "Coordinated coding competitions and technical workshops",
      "Collaborated across student teams to run campus events",
    ],
    media_url: null,
    sort_order: 3,
    status: "published",
    review_note:
      'Source resume states "200 over participants". Confirm in Admin if you want to publish "200+ participants".',
    updated_at: SEED_TIMESTAMP,
  },
];

export const VERIFIED_CERTIFICATES: CertificateRecord[] = [
  {
    id: "00000000-0000-0000-0000-000000000501",
    title: "Mastering MYSQL",
    issuer: "Udemy",
    file_url: null,
    file_type: null,
    sort_order: 1,
    status: "published",
    review_note: null,
    updated_at: SEED_TIMESTAMP,
  },
  {
    id: "00000000-0000-0000-0000-000000000502",
    title: "Data Science & Analytics",
    issuer: "HP",
    file_url: null,
    file_type: null,
    sort_order: 2,
    status: "published",
    review_note: null,
    updated_at: SEED_TIMESTAMP,
  },
  {
    id: "00000000-0000-0000-0000-000000000503",
    title: "Java Programing",
    issuer: "NPTL",
    file_url: null,
    file_type: null,
    sort_order: 3,
    status: "published",
    review_note: "Preserved exact resume transcription for owner check.",
    updated_at: SEED_TIMESTAMP,
  },
  {
    id: "00000000-0000-0000-0000-000000000504",
    title: "Machine Learning",
    issuer: "MathLab",
    file_url: null,
    file_type: null,
    sort_order: 4,
    status: "published",
    review_note: "Preserved exact resume transcription for owner check.",
    updated_at: SEED_TIMESTAMP,
  },
  {
    id: "00000000-0000-0000-0000-000000000505",
    title: "Get Start with DEVOPS",
    issuer: "AWS",
    file_url: null,
    file_type: null,
    sort_order: 5,
    status: "published",
    review_note: "Preserved exact resume transcription for owner check.",
    updated_at: SEED_TIMESTAMP,
  },
];

export const VERIFIED_RESUME_DOCUMENT: DocumentRecord = {
  id: "00000000-0000-0000-0000-000000000601",
  doc_key: "resume",
  file_url: null,
  storage_path: null,
  download_filename: "Sushant_Nirate_Resume.pdf",
  file_size_bytes: null,
  updated_at: SEED_TIMESTAMP,
};

export const VERIFIED_SITE_SETTINGS: SiteSettingsRecord = {
  id: "00000000-0000-0000-0000-000000000701",
  drive_folder_url:
    "https://drive.google.com/drive/folders/1u2ulz8H5QkbTZXGhYfWNB8972rq4pRo_",
  contact_email: "sushantnirate23@gmail.com",
  contact_phone: "+91 9082874877",
  github_url: "https://github.com/Sush2307",
  linkedin_url: "https://www.linkedin.com/in/sushant-nirate",
  seo_title: "Sushant Nirate | Software Developer & AI/ML Enthusiast",
  seo_description:
    "Personal developer portfolio of Sushant Nirate — B.Tech Information Technology student building web applications, Python desktop software, and AI/ML solutions.",
  og_image_url: null,
  footer_tagline:
    "Information Technology Student | Software Developer | AI/ML Enthusiast",
  theme_accent: "#DE6D3E",
  nav_labels: {
    welcome: "Sushant",
    capabilities: "What I Build",
    approach: "Approach",
    projects: "Projects",
    education: "Education",
    skills: "Skills",
    hackathons: "Hackathons",
    certificates: "Certificates",
    contact: "Connect",
  },
  updated_at: SEED_TIMESTAMP,
};

export const VERIFIED_PORTFOLIO_SNAPSHOT: PortfolioSnapshot = {
  source: "seed-fallback",
  profile: VERIFIED_PROFILE,
  projects: VERIFIED_PROJECTS,
  skills: VERIFIED_SKILLS,
  education: VERIFIED_EDUCATION,
  hackathonsLeadership: VERIFIED_HACKATHONS_LEADERSHIP,
  certificates: VERIFIED_CERTIFICATES,
  resumeDocument: VERIFIED_RESUME_DOCUMENT,
  siteSettings: VERIFIED_SITE_SETTINGS,
};
