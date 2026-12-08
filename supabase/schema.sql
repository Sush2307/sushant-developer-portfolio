-- Sushant Nirate Portfolio — Supabase PostgreSQL Schema & RLS Policies
-- Run this script in the Supabase SQL Editor before running seed.sql.

create extension if not exists "pgcrypto";

-- Shared updated_at trigger
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- Optional helper: checks whether current authenticated user is permitted admin.
-- In addition, disable public Sign Ups in Supabase Dashboard:
-- Authentication -> Providers -> Email -> Confirm email ON, Allow new users to sign up OFF.
create or replace function public.is_portfolio_admin()
returns boolean
language sql
stable
as $$
  select auth.role() = 'authenticated';
$$;

-- 1. Profile (single row)
create table if not exists public.profile (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  headline text not null,
  hero_intro text not null,
  cta_card_blurb text not null,
  location text not null default 'Mumbai, India',
  profile_image_url text,
  beyond_tech_title text not null default 'Beyond Technology',
  beyond_tech_bio text not null default '',
  beyond_tech_published boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 2. Projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  context text not null,
  project_type text not null,
  summary text not null,
  problem text not null,
  solution text not null,
  user_flow jsonb not null default '[]'::jsonb,
  tech_stack jsonb not null default '[]'::jsonb,
  implementation_details jsonb not null default '[]'::jsonb,
  outcome text not null,
  repo_url text,
  live_url text,
  cover_image_url text,
  cursor_color text not null default '#47BEAE',
  sort_order integer not null default 0,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  review_note text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 3. Project Media
create table if not exists public.project_media (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  url text not null,
  alt_text text not null,
  caption text,
  media_type text not null default 'image' check (media_type in ('image', 'diagram')),
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 4. Technical Skills
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  items jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  status text not null default 'published' check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 5. Education
create table if not exists public.education (
  id uuid primary key default gen_random_uuid(),
  institution text not null,
  degree text not null,
  field text,
  period text not null,
  grade text,
  highlights text,
  sort_order integer not null default 0,
  status text not null default 'published' check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 6. Hackathons & Leadership
create table if not exists public.hackathons_leadership (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('hackathon', 'leadership')),
  title text not null,
  role text,
  period text not null,
  description text not null,
  details jsonb not null default '[]'::jsonb,
  media_url text,
  sort_order integer not null default 0,
  status text not null default 'published' check (status in ('draft', 'published', 'archived')),
  review_note text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 7. Certificates
create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  issuer text not null,
  file_url text,
  file_type text check (file_type in ('image', 'pdf')),
  sort_order integer not null default 0,
  status text not null default 'published' check (status in ('draft', 'published', 'archived')),
  review_note text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 8. Documents (e.g., resume)
create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  doc_key text not null unique,
  file_url text,
  storage_path text,
  download_filename text not null default 'Sushant_Nirate_Resume.pdf',
  file_size_bytes integer,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 9. Site Settings (single row)
create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  drive_folder_url text not null,
  contact_email text not null,
  contact_phone text not null,
  github_url text not null,
  linkedin_url text not null,
  seo_title text not null,
  seo_description text not null,
  og_image_url text,
  footer_tagline text not null,
  theme_accent text not null default '#DE6D3E',
  nav_labels jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 10. Media Library Metadata (admin gallery tracking)
create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  url text not null,
  storage_path text not null,
  bucket text not null check (bucket in ('public-assets', 'admin-drafts')),
  mime_type text not null,
  size_bytes integer not null,
  category text not null default 'other' check (category in ('profile', 'project', 'certificate', 'og', 'other')),
  created_at timestamptz not null default timezone('utc', now())
);

-- Attach updated_at triggers
drop trigger if exists set_updated_at_profile on public.profile;
create trigger set_updated_at_profile before update on public.profile for each row execute function public.handle_updated_at();

drop trigger if exists set_updated_at_projects on public.projects;
create trigger set_updated_at_projects before update on public.projects for each row execute function public.handle_updated_at();

drop trigger if exists set_updated_at_project_media on public.project_media;
create trigger set_updated_at_project_media before update on public.project_media for each row execute function public.handle_updated_at();

drop trigger if exists set_updated_at_skills on public.skills;
create trigger set_updated_at_skills before update on public.skills for each row execute function public.handle_updated_at();

drop trigger if exists set_updated_at_education on public.education;
create trigger set_updated_at_education before update on public.education for each row execute function public.handle_updated_at();

drop trigger if exists set_updated_at_hackathons on public.hackathons_leadership;
create trigger set_updated_at_hackathons before update on public.hackathons_leadership for each row execute function public.handle_updated_at();

drop trigger if exists set_updated_at_certificates on public.certificates;
create trigger set_updated_at_certificates before update on public.certificates for each row execute function public.handle_updated_at();

drop trigger if exists set_updated_at_documents on public.documents;
create trigger set_updated_at_documents before update on public.documents for each row execute function public.handle_updated_at();

drop trigger if exists set_updated_at_site_settings on public.site_settings;
create trigger set_updated_at_site_settings before update on public.site_settings for each row execute function public.handle_updated_at();

-- Enable Row Level Security on every table
alter table public.profile enable row level security;
alter table public.projects enable row level security;
alter table public.project_media enable row level security;
alter table public.skills enable row level security;
alter table public.education enable row level security;
alter table public.hackathons_leadership enable row level security;
alter table public.certificates enable row level security;
alter table public.documents enable row level security;
alter table public.site_settings enable row level security;
alter table public.media_assets enable row level security;

-- Public Read Policies (Published content only)
create policy "Public read profile" on public.profile
  for select using (true);

create policy "Public read published projects" on public.projects
  for select using (status = 'published');

create policy "Public read media of published projects" on public.project_media
  for select using (
    exists (
      select 1 from public.projects p
      where p.id = project_media.project_id and p.status = 'published'
    )
  );

create policy "Public read published skills" on public.skills
  for select using (status = 'published');

create policy "Public read published education" on public.education
  for select using (status = 'published');

create policy "Public read published hackathons_leadership" on public.hackathons_leadership
  for select using (status = 'published');

create policy "Public read published certificates" on public.certificates
  for select using (status = 'published');

create policy "Public read documents" on public.documents
  for select using (true);

create policy "Public read site_settings" on public.site_settings
  for select using (true);

-- Authenticated Admin Full Access Policies
create policy "Admin full access profile" on public.profile
  for all using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());

create policy "Admin full access projects" on public.projects
  for all using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());

create policy "Admin full access project_media" on public.project_media
  for all using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());

create policy "Admin full access skills" on public.skills
  for all using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());

create policy "Admin full access education" on public.education
  for all using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());

create policy "Admin full access hackathons_leadership" on public.hackathons_leadership
  for all using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());

create policy "Admin full access certificates" on public.certificates
  for all using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());

create policy "Admin full access documents" on public.documents
  for all using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());

create policy "Admin full access site_settings" on public.site_settings
  for all using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());

create policy "Admin full access media_assets" on public.media_assets
  for all using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());

-- Storage Buckets & Policies
insert into storage.buckets (id, name, public)
values ('public-assets', 'public-assets', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('admin-drafts', 'admin-drafts', false)
on conflict (id) do nothing;

create policy "Public read public-assets" on storage.objects
  for select using (bucket_id = 'public-assets');

create policy "Admin write public-assets" on storage.objects
  for all using (bucket_id = 'public-assets' and public.is_portfolio_admin())
  with check (bucket_id = 'public-assets' and public.is_portfolio_admin());

create policy "Admin manage admin-drafts" on storage.objects
  for all using (bucket_id = 'admin-drafts' and public.is_portfolio_admin())
  with check (bucket_id = 'admin-drafts' and public.is_portfolio_admin());
