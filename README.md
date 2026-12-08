# Sushant Nirate — Personal Developer Portfolio & Admin CMS

A creative-agency-inspired personal developer portfolio and single-admin CMS built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **GSAP + ScrollTrigger**, and **Supabase** (PostgreSQL, Auth, Storage).

Visual structure, color grading (`#F9F3E8`, `#DE6D3E`, `#1C1C1C`, `#DFAC45`, `#47BEAE`), scalloped framing, and horizontal desktop storytelling were designed from direct inspection of `https://www.bigdirty.agency/` using original copy, verified portfolio data, and custom SVG illustrations.

---

## 1. Prerequisites

- **Node.js 20+** and **npm**
- A **Supabase** project (free tier works)
- A **Vercel** account (free hobby deployment works)
- Your latest resume PDF (`resume.pdf`)

---

## 2. Local Setup (Windows, macOS & Linux)

### On Windows (PowerShell or Command Prompt)
1. Install **Node.js 20+ LTS** from [https://nodejs.org/](https://nodejs.org/) (if not already installed).
2. Extract `sushant-developer-portfolio.zip` to a normal folder (for example `C:\Projects\sushant-developer-portfolio`).
3. Open **PowerShell** or **Command Prompt** inside the extracted `sushant-developer-portfolio` folder and install dependencies:
   ```powershell
   npm install
   ```
4. *(Optional for Admin CMS & Supabase)* Copy `.env.example` to `.env.local` and fill in your Supabase credentials:
   ```powershell
   copy .env.example .env.local
   ```
5. Start the development server (or production server):
   ```powershell
   npm run dev
   ```
   Or build and run production mode:
   ```powershell
   npm run build
   npm run start
   ```
   Open [http://localhost:3000](http://localhost:3000).

### On macOS / Linux
1. Open `/Users/sachinnirate/.gemini/antigravity/scratch/sushant-developer-portfolio`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env.local` and fill in your credentials:
   ```bash
   cp .env.example .env.local
   ```
   Variables:
   - `NEXT_PUBLIC_SITE_URL` — `http://localhost:3000` locally, or your Vercel URL in production
   - `NEXT_PUBLIC_SUPABASE_URL` — from Supabase Project Settings → API
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` — from Supabase Project Settings → API
   - `SUPABASE_SERVICE_ROLE_KEY` — server-only key (never prefix with `NEXT_PUBLIC_`)
   - `ADMIN_EMAIL` — your single administrator email address
4. Your resume PDF is included at `public/documents/resume.pdf` (and can also be replaced anytime via `/admin` → **Resume PDF**).
5. Start the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).
   *(Note: Before Supabase keys are added, the public site safely renders using the verified seed fallback in `src/data/verified-seed.ts`.)*

---

## 3. Supabase Database, Storage & Single-Admin Setup

### Step A — Create Tables, RLS Policies & Storage Buckets
1. Open your Supabase project → **SQL Editor**.
2. Run [`supabase/schema.sql`](./supabase/schema.sql).
   - Creates `profile`, `projects`, `project_media`, `skills`, `education`, `hackathons_leadership`, `certificates`, `documents`, `site_settings`, and `media_assets`.
   - Enables **Row Level Security (RLS)** on every table so anonymous visitors can read only `status = 'published'` rows.
   - Creates two Storage buckets:
     - `public-assets` (public read, authenticated admin write)
     - `admin-drafts` (private, authenticated admin only)
3. Run [`supabase/seed.sql`](./supabase/seed.sql) to populate verified resume content as `published` and unverified project ideas as `draft`.

### Step B — Create Single Administrator Account (No Public Sign-Up)
1. In Supabase Dashboard → **Authentication → Providers → Email**:
   - Disable **Allow new users to sign up** so no public registration is possible.
2. Go to **Authentication → Users → Add user → Create new user**:
   - Enter your admin email (matching `ADMIN_EMAIL` in `.env.local`) and a strong password.
   - Never commit this password or any `.env*` file to Git.
3. Visit `/admin/login` to sign in. Password recovery is supported at `/admin/reset-password`.

---

## 4. Editing Content in `/admin`

Sign in at `/admin` to manage all 12 CMS modules without code changes:
- **Dashboard:** Overview counts + owner verification checklist
- **Profile:** Name, headline, hero intro, CTA blurb, profile image, and **Beyond Technology** section toggle
- **Projects:** Create/edit/reorder/preview/publish/archive/delete projects & attach screenshots
- **Skills / Education / Hackathons:** Manage and reorder entries
- **Certificates:** Edit titles/issuers, upload certificate images or PDFs for inline preview
- **Google Drive:** Update the public `View All Certificates` Drive URL
- **Resume PDF:** Upload a validated PDF resume and configure the download filename (`Sushant_Nirate_Resume.pdf`)
- **Contact / Media Gallery / Site Settings:** Edit email, phone, GitHub, LinkedIn, SEO metadata, OG image, navigation labels, and footer tagline

### Items Flagged for Owner Verification in `/admin`
- Upload your latest **Resume PDF** (`public/documents/resume.pdf` or via **Resume PDF** tab).
- Review and confirm certificate spellings transcribed from your resume (`Java Programing | NPTL`, `Machine Learning | MathLab`, `Get Start with DEVOPS | AWS`).
- Confirm **Technical Council Member** phrasing (`"200 over participants"` vs `"200+ participants"`).
- Review draft project placeholders (`GovHealth-SLM / AI Sarthi DB`, `Classroom Behaviour Detection using YOLO12m`, `Volunteer / Community Platform`, `Resume and Transcript Screening Dashboard`) before publishing.
- Add personal details to **Beyond Technology** and enable **Publish on Public Site** when ready.

---

## 5. Deploying to Vercel

1. Push this repository to GitHub (`.gitignore` excludes `.env*` and `node_modules`).
2. Import the repository in [Vercel](https://vercel.com/).
3. Add all environment variables from `.env.example` in **Vercel Project Settings → Environment Variables**.
4. Set `NEXT_PUBLIC_SITE_URL` to your deployed `https://<project>.vercel.app` URL.
5. In Supabase **Authentication → URL Configuration**, add your Vercel domain and `https://<project>.vercel.app/admin/reset-password` to **Redirect URLs**.
6. Deploy and verify:
   - `/` loads published sections and horizontal desktop / vertical mobile layouts
   - `/projects/authvalidator` and `/projects/focusguard` load case studies
   - `/api/resume` downloads `Sushant_Nirate_Resume.pdf`
   - `/admin` redirects unauthenticated visitors to `/admin/login`

---

## 6. Troubleshooting

- **`/admin` redirects to `/admin/login` with `?setup=required`:** Ensure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are set in `.env.local` (or Vercel env vars).
- **`/api/resume` returns 404:** Place your PDF at `public/documents/resume.pdf` or upload one in `/admin` → **Resume PDF**.
- **Google Drive folder returns Access Denied:** Ensure your Drive folder sharing is set to *"Anyone with the link — Viewer"*.
- **Horizontal scroll not animating on desktop:** Check whether your OS/browser has `prefers-reduced-motion: reduce` enabled (motion is intentionally disabled when reduced motion is preferred).
