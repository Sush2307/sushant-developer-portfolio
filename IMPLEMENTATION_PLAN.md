# Implementation Plan

**Project:** Sushant Nirate — Personal Developer Portfolio & Admin CMS  
**Stack:** Next.js 15 (App Router), TypeScript, React 19, Tailwind CSS + Custom CSS, GSAP + ScrollTrigger, Supabase (PostgreSQL, Auth, Storage), Vercel

---

## Architecture

1. **Public Portfolio (`/`, `/projects/[slug]`, `/api/resume`)**
   - Server Components fetch published data from Supabase (`src/lib/portfolio-data.ts`) with safe automatic fallback to verified seed data (`src/data/verified-seed.ts`) when Supabase environment variables are not yet configured.
   - Reference-faithful `bigdirty.agency` visual system: fixed left navigation rail (`62px` desktop) / top bar (`48px` mobile), slide-over navigation drawer, scalloped inset borders, handwritten script section badges, bold condensed uppercase headings, high-contrast Cream (`#F9F3E8`), Burnt Orange (`#DE6D3E`), Charcoal (`#1C1C1C`), Mustard (`#DFAC45`), and Teal (`#47BEAE`) surfaces.
   - GSAP + ScrollTrigger horizontal-scroll track on desktop (`>= 1024px`) with anchor navigation support, natural vertical stacking on tablet/mobile, and full `prefers-reduced-motion` support.
   - Resume download endpoint (`/api/resume`) streams the active Supabase resume or `public/documents/resume.pdf` with `Content-Disposition: attachment; filename="Sushant_Nirate_Resume.pdf"`, returning a clear JSON/HTML status if the PDF has not been added yet.

2. **Database & Storage (`supabase/schema.sql`, `supabase/seed.sql`)**
   - Tables: `profile`, `projects`, `project_media`, `skills`, `education`, `hackathons_leadership`, `certificates`, `documents`, `site_settings`.
   - Strict RLS: `anon` can `SELECT` published records only; single authenticated admin user can insert/update/delete.
   - Storage buckets: `public-assets` (public read, admin write) and `admin-drafts` (admin-only private bucket).

3. **Admin Dashboard (`/admin`, `/admin/login`, `/admin/reset-password`)**
   - Protected by Supabase SSR session middleware (`src/middleware.ts`) + server-side auth checks in Server Actions and API routes.
   - Single-admin email/password login (public sign-up disabled in Supabase Auth settings) + password reset flow.
   - All 12 modules implemented in a clean tabbed/sidebar workspace:
     1. Overview Dashboard & Verification Alerts
     2. Profile Manager (including Beyond Technology publish toggle)
     3. Projects Manager (CRUD, reorder, draft/published/archived, preview, media attachments)
     4. Skills Manager
     5. Education Manager
     6. Hackathons & Leadership Manager
     7. Certificate Manager (CRUD, reorder, file upload & preview)
     8. Google Drive Link Manager
     9. Resume Manager (PDF-only upload with magic-byte validation, max size, custom download filename)
     10. Contact Manager
     11. Gallery / Media Manager
     12. Site Settings (SEO metadata, OG image, navigation labels, footer tagline)
