export type PublishStatus = "draft" | "published" | "archived";

export interface ProfileRecord {
  id: string;
  name: string;
  headline: string;
  hero_intro: string;
  cta_card_blurb: string;
  location: string;
  profile_image_url: string | null;
  beyond_tech_title: string;
  beyond_tech_bio: string;
  beyond_tech_published: boolean;
  updated_at: string;
}

export interface ProjectMediaRecord {
  id: string;
  project_id: string;
  url: string;
  alt_text: string;
  caption: string | null;
  media_type: "image" | "diagram";
  sort_order: number;
}

export interface ProjectRecord {
  id: string;
  slug: string;
  title: string;
  context: string;
  project_type: string;
  summary: string;
  problem: string;
  solution: string;
  user_flow: string[];
  tech_stack: string[];
  implementation_details: string[];
  outcome: string;
  repo_url: string | null;
  live_url: string | null;
  cover_image_url: string | null;
  cursor_color: string;
  sort_order: number;
  status: PublishStatus;
  review_note: string | null;
  media?: ProjectMediaRecord[];
  updated_at: string;
}

export interface SkillGroupRecord {
  id: string;
  category: string;
  items: string[];
  sort_order: number;
  status: PublishStatus;
  updated_at: string;
}

export interface EducationRecord {
  id: string;
  institution: string;
  degree: string;
  field: string | null;
  period: string;
  grade: string | null;
  highlights: string | null;
  sort_order: number;
  status: PublishStatus;
  updated_at: string;
}

export interface HackathonLeadershipRecord {
  id: string;
  kind: "hackathon" | "leadership";
  title: string;
  role: string | null;
  period: string;
  description: string;
  details: string[];
  media_url: string | null;
  sort_order: number;
  status: PublishStatus;
  review_note: string | null;
  updated_at: string;
}

export interface CertificateRecord {
  id: string;
  title: string;
  issuer: string;
  file_url: string | null;
  file_type: "image" | "pdf" | null;
  sort_order: number;
  status: PublishStatus;
  review_note: string | null;
  updated_at: string;
}

export interface DocumentRecord {
  id: string;
  doc_key: string;
  file_url: string | null;
  storage_path: string | null;
  download_filename: string;
  file_size_bytes: number | null;
  updated_at: string;
}

export interface NavLabels {
  welcome: string;
  capabilities: string;
  approach: string;
  projects: string;
  education: string;
  skills: string;
  hackathons: string;
  certificates: string;
  contact: string;
}

export interface SiteSettingsRecord {
  id: string;
  drive_folder_url: string;
  contact_email: string;
  contact_phone: string;
  github_url: string;
  linkedin_url: string;
  seo_title: string;
  seo_description: string;
  og_image_url: string | null;
  footer_tagline: string;
  theme_accent: string;
  nav_labels: NavLabels;
  updated_at: string;
}

export interface MediaAssetRecord {
  id: string;
  title: string;
  url: string;
  storage_path: string;
  bucket: "public-assets" | "admin-drafts";
  mime_type: string;
  size_bytes: number;
  category: "profile" | "project" | "certificate" | "og" | "other";
  created_at: string;
}

export interface PortfolioSnapshot {
  source: "supabase" | "seed-fallback";
  profile: ProfileRecord;
  projects: ProjectRecord[];
  skills: SkillGroupRecord[];
  education: EducationRecord[];
  hackathonsLeadership: HackathonLeadershipRecord[];
  certificates: CertificateRecord[];
  resumeDocument: DocumentRecord;
  siteSettings: SiteSettingsRecord;
}
