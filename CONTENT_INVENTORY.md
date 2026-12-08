# Content Inventory & Asset Audit

**Owner:** Sushant Nirate  
**Project Directory:** `/Users/sachinnirate/.gemini/antigravity/scratch/sushant-developer-portfolio`  
**Audit Date:** 2026-12-07

---

## 1. Confirmed Public Content (Verified from PRD)

### 1.1 Hero / Identity
- **Name:** Sushant Nirate
- **Positioning:** Information Technology Student | Software Developer | AI/ML Enthusiast
- **Primary CTA:** Explore My Work
- **Secondary CTA:** Let's Connect
- **Resume CTA:** Download Resume (`Sushant_Nirate_Resume.pdf`)

### 1.2 Capabilities ("What I Build")
- Python and application development
- Web development
- Database-backed applications
- AI and machine learning
- Document-processing and workflow-oriented solutions

### 1.3 Working Approach ("How I Approach Problems")
1. Understand the problem and users
2. Break the problem into practical steps
3. Build and test a working solution
4. Improve based on feedback and results

### 1.4 Featured Projects (Published Seed Content)

#### Project 1 — AuthValidator
- **Context:** Smart India Hackathon 2025
- **Description:** A web platform for verifying academic documents using OCR.
- **Verified Stack & Implementation Details:**
  - Django REST APIs validate extracted information against a SQL database
  - SHA-256 hashing to support document integrity
  - React and Tailwind CSS for the responsive interface
  - Verification outputs such as Verified or Fake/Suspicious
- **Missing Media:** Project screenshots, architecture/user-flow diagrams (UI renders structured workflow & architecture previews until real screenshots are uploaded in `/admin`).

#### Project 2 — FocusGuard
- **Type:** AI-powered productivity and focus management desktop application
- **Context:** Hackathon project
- **Verified Stack & Implementation Details:**
  - Python and PyQt5 desktop application for managing focus sessions and tracking productivity
  - Real-time application monitoring and blocked-app detection
  - Streak tracking, gamification, and analytics using SQLite, `psutil`, and `matplotlib`
  - Machine-learning-based focus insights and personalized recommendations using `scikit-learn`
  - Local-first architecture
- **Missing Media:** Application screenshots (UI renders structured workflow & feature previews until real screenshots are uploaded in `/admin`).

### 1.5 Education
1. **University of Mumbai — Vidyalankar Institute of Technology**
   - Bachelor of Technology in Information Technology (2024–2028)
   - CGPA: 9.1/10
2. **Kendriya Vidyalaya Ambernath, Mumbai**
   - CBSE Class XII — Science (PCM + Computer Science) (2023–2024)
3. **Kendriya Vidyalaya Southern Command, Pune**
   - CBSE Class X (2021–2022)

### 1.6 Technical Skills
- **Programming languages:** Python, C, Java
- **Web development:** HTML5, React.js, Node.js
- **Database:** MySQL, MongoDB
- **AI / ML:** Machine Learning, Deep Learning
*(No proficiency bars or percentages.)*

### 1.7 Hackathons & Leadership
1. **Smart India Hackathon (SIH) 2025** — Developed AuthValidator, a document-verification platform using OCR, Django REST APIs, and secure hashing techniques.
2. **Innov-77 — 24-Hour Hackathon (February 2026)** — Built a Hospital Workflow Optimization Agent to predict patient inflow and optimize doctor/bed allocation in a 24-hour team sprint.
3. **Technical Council Member** — Organized coding competitions and workshops. *(Note: Source phrasing "200 over participants" is flagged in Admin draft review for owner confirmation before publishing as "200+ participants".)*

### 1.8 Certificates & Achievements
*(Exact transcription preserved from PRD/resume for owner verification in `/admin`.)*
- `Mastering MYSQL` | `Udemy`
- `Data Science & Analytics` | `HP`
- `Java Programing` | `NPTL`
- `Machine Learning` | `MathLab`
- `Get Start with DEVOPS` | `AWS`

- **Google Drive Certificate Folder (Verified URL):** `https://drive.google.com/drive/folders/1u2ulz8H5QkbTZXGhYfWNB8972rq4pRo_`

### 1.9 Contact & Social Links
- **Email:** `sushantnirate23@gmail.com` (`mailto:sushantnirate23@gmail.com`)
- **Phone:** `+91 9082874877` (`tel:+919082874877`)
- **GitHub:** `https://github.com/Sush2307`
- **LinkedIn:** `https://www.linkedin.com/in/sushant-nirate`

---

## 2. Unpublished Drafts (Hidden from Public Site Until Verified)

Seeded with `status = 'draft'` (or `beyond_tech_published = false`):
- **Draft Project:** GovHealth-SLM / AI Sarthi DB
- **Draft Project:** Classroom Behaviour Detection using YOLO12m
- **Draft Project:** Volunteer/community platform
- **Draft Project:** Resume and transcript screening dashboard
- **Draft Section:** About / Beyond Technology narrative (`beyond_tech_published = false`)
- **Draft Review Flag:** Technical Council Member participant count wording ("200 over participants" -> confirm "200+ participants") and certificate title spellings (`Java Programing | NPTL`, `Machine Learning | MathLab`, `Get Start with DEVOPS | AWS`).

---

## 3. Missing External Assets & Credentials

| Item | Status | Impact |
| :--- | :--- | :--- |
| `public/documents/resume.pdf` | **Not provided yet** | Add your PDF to `public/documents/resume.pdf` or upload via `/admin` -> Resume Manager. |
| Project screenshots & certificate files | **Not provided yet** | Upload via `/admin` -> Projects / Certificates / Media Manager. |
| Node.js & npm | **Not installed on system PATH** | Required locally to run `npm install`, `npm run dev`, and `npm run build`. |
| Supabase project credentials | **Not provided yet** | Needed in `.env.local` for live DB persistence, `/admin` login, and Storage uploads (public site renders verified seed fallback cleanly without DB keys). |
