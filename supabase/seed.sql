-- Sushant Nirate Portfolio — Verified Seed Data
-- Run after schema.sql. Safe to re-run (uses fixed UUIDs + ON CONFLICT DO NOTHING).

insert into public.profile (
  id, name, headline, hero_intro, cta_card_blurb, location, profile_image_url,
  beyond_tech_title, beyond_tech_bio, beyond_tech_published
)
values (
  '00000000-0000-0000-0000-000000000001',
  'Sushant Nirate',
  'Information Technology Student | Software Developer | AI/ML Enthusiast',
  'I build practical web applications, Python tools, and AI-assisted workflows that turn messy real-world problems into reliable software.',
  'B.Tech IT student building across Django, React, Python desktop tools, and applied machine learning.',
  'Mumbai, Maharashtra',
  '/images/sushant-campus.jpg',
  'Beyond Technology',
  'Curious about how systems, teams, and ideas come together beyond the terminal. Add personal notes, hobbies, or stories here before publishing.',
  false
)
on conflict (id) do nothing;

-- Featured Published Projects (4 verified projects: AuthValidator, FocusGuard, SwasthSathi, InfoMed) + 3 Unpublished Draft Candidates
insert into public.projects (
  id, slug, title, context, project_type, summary, problem, solution,
  user_flow, tech_stack, implementation_details, outcome, repo_url, cursor_color, sort_order, status, review_note
)
values
(
  '00000000-0000-0000-0000-000000000101',
  'authvalidator',
  'AuthValidator',
  'Smart India Hackathon 2025',
  'Academic Document Verification Web Platform',
  'A web platform for verifying academic documents using OCR, Django REST validation, and SHA-256 integrity hashing.',
  'Manual verification of academic documents is slow and prone to tampering when records cannot be cross-checked quickly against trusted database entries.',
  'AuthValidator extracts document fields with OCR, validates them against a SQL database via Django REST APIs, and applies SHA-256 hashing to support document integrity inside a responsive React and Tailwind CSS interface.',
  '["Upload academic document in React UI", "Run OCR text extraction on submitted file", "Validate extracted fields via Django REST APIs against SQL records", "Compute and compare SHA-256 integrity hash", "Return verification status: Verified or Fake/Suspicious"]'::jsonb,
  '["Python", "Django REST Framework", "SQL", "OCR", "SHA-256", "React", "Tailwind CSS"]'::jsonb,
  '["Django REST APIs validate extracted document fields against a SQL database.", "SHA-256 hashing supports document integrity verification.", "Responsive interface built with React and Tailwind CSS.", "Outputs clear verification results such as Verified or Fake/Suspicious."]'::jsonb,
  'Built as a Smart India Hackathon 2025 project demonstrating automated academic document verification and integrity checking.',
  null,
  '#47BEAE',
  1,
  'published',
  'Upload verified screenshots or architecture diagrams in Admin > Projects.'
),
(
  '00000000-0000-0000-0000-000000000102',
  'focusguard',
  'FocusGuard',
  'Hackathon Project',
  'AI-Powered Productivity & Focus Desktop App',
  'A local-first Python and PyQt5 desktop application for managing focus sessions, monitoring distracting apps, and generating ML-based focus insights.',
  'Staying focused on a desktop computer is difficult when distracting applications run uninterrupted and users lack local-first analytics about their session habits.',
  'FocusGuard combines a PyQt5 desktop interface with real-time process monitoring via psutil, local SQLite storage, matplotlib analytics, and scikit-learn recommendations to support structured focus sessions.',
  '["Configure focus session and blocked-app list in PyQt5", "Start session with real-time background process monitoring via psutil", "Detect blocked applications during active focus periods", "Store session history and streaks locally in SQLite", "Visualize productivity analytics with matplotlib and generate scikit-learn insights"]'::jsonb,
  '["Python", "PyQt5", "SQLite", "psutil", "matplotlib", "scikit-learn"]'::jsonb,
  '["Python and PyQt5 desktop application for managing focus sessions and tracking productivity.", "Real-time application monitoring and blocked-app detection.", "Streak tracking, gamification, and analytics using SQLite, psutil, and matplotlib.", "Machine-learning-based focus insights and personalized recommendations using scikit-learn.", "Local-first architecture keeping user session data on-device."]'::jsonb,
  'Developed as a hackathon project delivering a local-first desktop focus assistant with analytics and ML recommendations.',
  null,
  '#DFAC45',
  2,
  'published',
  'Upload verified desktop screenshots in Admin > Projects.'
),
(
  '00000000-0000-0000-0000-000000000107',
  'swasthsathi',
  'SwasthSathi',
  'Team Coding Nitrates • Health AI',
  'AI Health Monitoring & Risk Assessment Platform',
  'Real-time autonomous health monitoring system with WebSocket vitals streaming, ML + Claude AI risk scoring, 3-tier emergency escalation, and explainable clinical reasoning.',
  'Tracking live patient vitals (heart rate, SpO2, temperature, HRV, and respiratory rate) without personalized baselines and tiered escalation makes early anomaly detection slow and noisy.',
  'SwasthSathi pairs a React 18, Vite, Tailwind CSS, Zustand, and Recharts monitoring dashboard with an Express + WebSocket backend, custom ML prediction engine, Claude Sonnet reasoning with offline local fallback, and SQLite audit logging.',
  '["Stream live vital signs over WebSocket (/ws/vitals) or wearable CSV ingestion", "Calibrate a rolling 20-reading personalized baseline and 5-reading directional trends", "Run autonomous 3-second risk analysis via ML prediction models and Claude Sonnet", "Visualize radial risk gauge (0-10), live vital area charts, and streaming reasoning", "Trigger Yellow, Orange, or Red escalation tiers with cooldowns and CSV audit export"]'::jsonb,
  '["React 18", "Vite", "Tailwind CSS", "Zustand", "Recharts", "Node.js", "Express", "WebSocket (ws)", "SQLite", "Anthropic Claude API"]'::jsonb,
  '["Express + WebSocket (/ws/vitals) backend with SQLite persistence, Helmet, CORS, and rate limiting.", "Autonomous 3-second agent loop using Zustand to stream clinical reasoning and feature weights.", "ML prediction engine combining feature engineering, logistic regression, Bayesian probability correction, and rule-based fallback.", "3-tier emergency escalation (Yellow, Orange, Red) with cooldowns, critical overlay modal, and Twilio SMS service."]'::jsonb,
  'Working full-stack health monitoring platform with interactive live dashboard, backend ML tests, and offline-capable clinical rule fallback.',
  'https://github.com/Sush2307/Swastasathi',
  '#DE6D3E',
  3,
  'published',
  null
),
(
  '00000000-0000-0000-0000-000000000108',
  'infomed',
  'InfoMed (GovHealth-SLM)',
  'Healthcare Data & SLM Platform',
  'Evidence-Grounded Small Language Model & Analytics',
  'Evidence-grounded Small Language Model and FastAPI analytics platform indexing 1,180,313 official Indian healthcare records across 778 indicators with 3-tier hybrid routing.',
  'General-purpose LLMs frequently hallucinate Indian public health statistics or mix up state averages with district-level figures across large government survey datasets.',
  'InfoMed pairs a React 18, TypeScript, Tailwind CSS, and Recharts frontend with a FastAPI backend using precomputed inverted-index retrieval, numerical grounding checks, clinical safety abstention, and 3-tier routing across OpenRouter, a QLoRA fine-tuned Qwen3-1.7B adapter, and a deterministic fact engine.',
  '["Ask healthcare questions or filter by state, district, indicator, and survey source", "Execute sub-4 ms inverted-index retrieval across 1,180,313 NFHS-5, HMIS, AHS, and Hospital Directory records", "Enforce clinical safety abstention and missing-data abstention for unrecorded scopes", "Route synthesis across OpenRouter NVIDIA Nemotron, hosted Qwen3-1.7B QLoRA, or Deterministic Evidence Provider", "Cross-check numerical outputs against retrieved rows and render prose, Recharts visuals, and tables"]'::jsonb,
  '["Python", "FastAPI", "React 18", "TypeScript", "Tailwind CSS", "Vite", "Recharts", "Pandas", "NumPy", "Qwen3-1.7B (QLoRA)", "OpenRouter"]'::jsonb,
  '["Indexes 1,180,313 records across 778 canonical healthcare indicators covering 28 States, 8 UTs, and 700+ Districts.", "Precomputed inverted-index lookups cut average query time from 704.12 ms to 2.52 ms (279x faster).", "3-tier ModelService router with circuit breaker, numerical grounding verification, and deterministic fallback.", "Includes 4-bit QLoRA training script, Schemes explorer (PM-JAY, JSY, PMMVY), and 16-category held-out accuracy audit."]'::jsonb,
  'Passed 16/16 held-out healthcare QA benchmark categories in the repository audit suite, with included IEEE paper documentation.',
  'https://github.com/Sush2307/InfoMed',
  '#47BEAE',
  4,
  'published',
  null
),
-- Unpublished Draft Candidates (hidden from public until verified by owner)
(
  '00000000-0000-0000-0000-000000000104',
  'classroom-behaviour-detection-yolo12m',
  'Classroom Behaviour Detection using YOLO12m',
  'Draft Candidate',
  'Unverified Draft Project',
  'Draft placeholder for Classroom Behaviour Detection using YOLO12m. Pending owner verification of final details and media.',
  'Pending owner input.',
  'Pending owner input.',
  '[]'::jsonb,
  '[]'::jsonb,
  '[]'::jsonb,
  'Pending owner verification.',
  null,
  '#47BEAE',
  5,
  'draft',
  'Unverified draft from prior planning notes. Verify details, technologies, and screenshots before publishing.'
),
(
  '00000000-0000-0000-0000-000000000105',
  'volunteer-community-platform',
  'Volunteer / Community Platform',
  'Draft Candidate',
  'Unverified Draft Project',
  'Draft placeholder for Volunteer/community platform. Pending owner confirmation.',
  'Pending owner input.',
  'Pending owner input.',
  '[]'::jsonb,
  '[]'::jsonb,
  '[]'::jsonb,
  'Pending owner verification.',
  null,
  '#47BEAE',
  6,
  'draft',
  'Unverified draft from prior planning notes. Verify final name, description, and technologies before publishing.'
),
(
  '00000000-0000-0000-0000-000000000106',
  'resume-transcript-screening-dashboard',
  'Resume and Transcript Screening Dashboard',
  'Draft Candidate',
  'Unverified Draft Project',
  'Draft placeholder for Resume and transcript screening dashboard. Pending owner confirmation.',
  'Pending owner input.',
  'Pending owner input.',
  '[]'::jsonb,
  '[]'::jsonb,
  '[]'::jsonb,
  'Pending owner verification.',
  null,
  '#47BEAE',
  7,
  'draft',
  'Unverified draft from prior planning notes. Verify final name, description, and screenshots before publishing.'
)
on conflict (id) do nothing;

-- Technical Skills (Resume verified categories & items)
insert into public.skills (id, category, items, sort_order, status)
values
  ('00000000-0000-0000-0000-000000000201', 'Programming Languages', '["Python", "C", "Java"]'::jsonb, 1, 'published'),
  ('00000000-0000-0000-0000-000000000202', 'Web Development', '["HTML5", "React.js", "Node.js"]'::jsonb, 2, 'published'),
  ('00000000-0000-0000-0000-000000000203', 'Database', '["MySQL", "MongoDB"]'::jsonb, 3, 'published'),
  ('00000000-0000-0000-0000-000000000204', 'AI / ML', '["Machine Learning", "Deep Learning"]'::jsonb, 4, 'published')
on conflict (id) do nothing;

-- Education
insert into public.education (id, institution, degree, field, period, grade, sort_order, status)
values
  ('00000000-0000-0000-0000-000000000301', 'University of Mumbai — Vidyalankar Institute of Technology', 'Bachelor of Technology', 'Information Technology', '2024–2028', 'CGPA: 9.1/10', 1, 'published'),
  ('00000000-0000-0000-0000-000000000302', 'Kendriya Vidyalaya Ambernath, Mumbai', 'CBSE Class XII', 'Science (PCM + Computer Science)', '2023–2024', null, 2, 'published'),
  ('00000000-0000-0000-0000-000000000303', 'Kendriya Vidyalaya Southern Command, Pune', 'CBSE Class X', null, '2021–2022', null, 3, 'published')
on conflict (id) do nothing;

-- Hackathons & Leadership
insert into public.hackathons_leadership (id, kind, title, role, period, description, details, sort_order, status, review_note)
values
  (
    '00000000-0000-0000-0000-000000000401',
    'hackathon',
    'Smart India Hackathon (SIH) 2025',
    'Developer',
    '2025',
    'Developed AuthValidator, a document-verification platform using OCR, Django REST APIs, and secure hashing techniques.',
    '["OCR extraction and SQL database validation", "SHA-256 hashing for document integrity", "React and Tailwind CSS interface"]'::jsonb,
    1,
    'published',
    null
  ),
  (
    '00000000-0000-0000-0000-000000000402',
    'hackathon',
    'Innov-77 — 24-Hour Hackathon',
    'Team Sprint Developer',
    'February 2026',
    'Built a Hospital Workflow Optimization Agent to predict patient inflow and optimize doctor and bed allocation.',
    '["Worked in a 24-hour team sprint", "Designed and prototyped an AI-driven hospital-management solution"]'::jsonb,
    2,
    'published',
    null
  ),
  (
    '00000000-0000-0000-0000-000000000403',
    'leadership',
    'Technical Council Member',
    'Technical Council Member',
    'College Technical Council',
    'Organized coding competitions and workshops with focus on teamwork and event coordination.',
    '["Coordinated coding competitions and technical workshops", "Collaborated across student organizing teams"]'::jsonb,
    3,
    'published',
    'Source resume states "200 over participants". Confirm in Admin if you want to publish "200+ participants".'
  )
on conflict (id) do nothing;

-- Certificates (Exact resume transcriptions preserved for owner review)
insert into public.certificates (id, title, issuer, sort_order, status, review_note)
values
  ('00000000-0000-0000-0000-000000000501', 'Mastering MYSQL', 'Udemy', 1, 'published', 'Verify exact spelling and upload certificate file if desired.'),
  ('00000000-0000-0000-0000-000000000502', 'Data Science & Analytics', 'HP', 2, 'published', 'Upload certificate PDF/image if desired.'),
  ('00000000-0000-0000-0000-000000000503', 'Java Programing', 'NPTL', 3, 'published', 'Preserved from resume transcription ("Java Programing | NPTL"). Confirm official spelling after checking certificate file.'),
  ('00000000-0000-0000-0000-000000000504', 'Machine Learning', 'MathLab', 4, 'published', 'Preserved from resume transcription ("Machine Learning | MathLab"). Confirm official issuer spelling after checking certificate file.'),
  ('00000000-0000-0000-0000-000000000505', 'Get Start with DEVOPS', 'AWS', 5, 'published', 'Preserved from resume transcription ("Get Start with DEVOPS | AWS"). Confirm official title after checking certificate file.')
on conflict (id) do nothing;

-- Documents (Resume placeholder)
insert into public.documents (id, doc_key, file_url, storage_path, download_filename, file_size_bytes)
values (
  '00000000-0000-0000-0000-000000000601',
  'resume',
  null,
  null,
  'Sushant_Nirate_Resume.pdf',
  null
)
on conflict (doc_key) do nothing;

-- Site Settings
insert into public.site_settings (
  id, drive_folder_url, contact_email, contact_phone, github_url, linkedin_url,
  seo_title, seo_description, footer_tagline, theme_accent, nav_labels
)
values (
  '00000000-0000-0000-0000-000000000701',
  'https://drive.google.com/drive/folders/1u2ulz8H5QkbTZXGhYfWNB8972rq4pRo_',
  'sushantnirate23@gmail.com',
  '+91 9082874877',
  'https://github.com/Sush2307',
  'https://www.linkedin.com/in/sushant-nirate',
  'Sushant Nirate | Software Developer & AI/ML Enthusiast',
  'Personal developer portfolio of Sushant Nirate — B.Tech Information Technology student building web applications, Python desktop software, and AI/ML solutions.',
  'Information Technology Student | Software Developer | AI/ML Enthusiast',
  '#DE6D3E',
  '{
    "welcome": "Sushant",
    "capabilities": "What I Build",
    "approach": "Approach",
    "projects": "Projects",
    "education": "Education",
    "skills": "Skills",
    "hackathons": "Hackathons",
    "certificates": "Certificates",
    "contact": "Connect"
  }'::jsonb
)
on conflict (id) do nothing;
