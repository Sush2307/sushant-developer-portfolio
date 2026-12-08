import {
  VERIFIED_CERTIFICATES,
  VERIFIED_EDUCATION,
  VERIFIED_HACKATHONS_LEADERSHIP,
  VERIFIED_PORTFOLIO_SNAPSHOT,
  VERIFIED_PROFILE,
  VERIFIED_PROJECTS,
  VERIFIED_RESUME_DOCUMENT,
  VERIFIED_SITE_SETTINGS,
  VERIFIED_SKILLS,
} from "@/data/verified-seed";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type {
  CertificateRecord,
  DocumentRecord,
  EducationRecord,
  HackathonLeadershipRecord,
  MediaAssetRecord,
  PortfolioSnapshot,
  ProfileRecord,
  ProjectMediaRecord,
  ProjectRecord,
  SiteSettingsRecord,
  SkillGroupRecord,
} from "@/types/portfolio";

export interface AdminDashboardData {
  configured: boolean;
  profile: ProfileRecord;
  projects: ProjectRecord[];
  skills: SkillGroupRecord[];
  education: EducationRecord[];
  hackathonsLeadership: HackathonLeadershipRecord[];
  certificates: CertificateRecord[];
  resumeDocument: DocumentRecord;
  siteSettings: SiteSettingsRecord;
  mediaAssets: MediaAssetRecord[];
}

function normalizeStringList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.filter((item): item is string => typeof item === "string");
  }
  return [];
}

export async function getPublicPortfolioSnapshot(): Promise<PortfolioSnapshot> {
  if (!isSupabaseConfigured()) {
    return VERIFIED_PORTFOLIO_SNAPSHOT;
  }

  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return VERIFIED_PORTFOLIO_SNAPSHOT;
    }

    const [
      profileRes,
      projectsRes,
      mediaRes,
      skillsRes,
      educationRes,
      hackathonsRes,
      certificatesRes,
      resumeRes,
      settingsRes,
    ] = await Promise.all([
      supabase.from("profile").select("*").limit(1).maybeSingle(),
      supabase
        .from("projects")
        .select("*")
        .eq("status", "published")
        .order("sort_order", { ascending: true }),
      supabase
        .from("project_media")
        .select("*")
        .order("sort_order", { ascending: true }),
      supabase
        .from("skills")
        .select("*")
        .eq("status", "published")
        .order("sort_order", { ascending: true }),
      supabase
        .from("education")
        .select("*")
        .eq("status", "published")
        .order("sort_order", { ascending: true }),
      supabase
        .from("hackathons_leadership")
        .select("*")
        .eq("status", "published")
        .order("sort_order", { ascending: true }),
      supabase
        .from("certificates")
        .select("*")
        .eq("status", "published")
        .order("sort_order", { ascending: true }),
      supabase
        .from("documents")
        .select("*")
        .eq("doc_key", "resume")
        .limit(1)
        .maybeSingle(),
      supabase.from("site_settings").select("*").limit(1).maybeSingle(),
    ]);

    const mediaByProject = new Map<string, ProjectMediaRecord[]>();
    if (Array.isArray(mediaRes.data)) {
      for (const item of mediaRes.data as ProjectMediaRecord[]) {
        const current = mediaByProject.get(item.project_id) ?? [];
        current.push(item);
        mediaByProject.set(item.project_id, current);
      }
    }

    const profile: ProfileRecord = profileRes.data
      ? {
          ...VERIFIED_PROFILE,
          ...(profileRes.data as ProfileRecord),
        }
      : VERIFIED_PROFILE;

    const projects: ProjectRecord[] =
      Array.isArray(projectsRes.data) && projectsRes.data.length > 0
        ? (projectsRes.data as ProjectRecord[]).map((project) => ({
            ...project,
            user_flow: normalizeStringList(project.user_flow),
            tech_stack: normalizeStringList(project.tech_stack),
            implementation_details: normalizeStringList(
              project.implementation_details
            ),
            media: mediaByProject.get(project.id) ?? [],
          }))
        : VERIFIED_PROJECTS;

    const skills: SkillGroupRecord[] =
      Array.isArray(skillsRes.data) && skillsRes.data.length > 0
        ? (skillsRes.data as SkillGroupRecord[]).map((skill) => ({
            ...skill,
            items: normalizeStringList(skill.items),
          }))
        : VERIFIED_SKILLS;

    const education: EducationRecord[] =
      Array.isArray(educationRes.data) && educationRes.data.length > 0
        ? (educationRes.data as EducationRecord[])
        : VERIFIED_EDUCATION;

    const hackathonsLeadership: HackathonLeadershipRecord[] =
      Array.isArray(hackathonsRes.data) && hackathonsRes.data.length > 0
        ? (hackathonsRes.data as HackathonLeadershipRecord[]).map((item) => ({
            ...item,
            details: normalizeStringList(item.details),
          }))
        : VERIFIED_HACKATHONS_LEADERSHIP;

    const certificates: CertificateRecord[] =
      Array.isArray(certificatesRes.data) && certificatesRes.data.length > 0
        ? (certificatesRes.data as CertificateRecord[])
        : VERIFIED_CERTIFICATES;

    const resumeDocument: DocumentRecord = resumeRes.data
      ? (resumeRes.data as DocumentRecord)
      : VERIFIED_RESUME_DOCUMENT;

    const siteSettings: SiteSettingsRecord = settingsRes.data
      ? {
          ...VERIFIED_SITE_SETTINGS,
          ...(settingsRes.data as SiteSettingsRecord),
          nav_labels: {
            ...VERIFIED_SITE_SETTINGS.nav_labels,
            ...((settingsRes.data as SiteSettingsRecord).nav_labels ?? {}),
          },
        }
      : VERIFIED_SITE_SETTINGS;

    return {
      source: "supabase",
      profile,
      projects,
      skills,
      education,
      hackathonsLeadership,
      certificates,
      resumeDocument,
      siteSettings,
    };
  } catch {
    return VERIFIED_PORTFOLIO_SNAPSHOT;
  }
}

export async function getPublishedProjectBySlug(
  slug: string
): Promise<{ project: ProjectRecord | null; siteSettings: SiteSettingsRecord }> {
  const snapshot = await getPublicPortfolioSnapshot();
  const project = snapshot.projects.find((item) => item.slug === slug) ?? null;
  return { project, siteSettings: snapshot.siteSettings };
}

export async function getAdminDashboardData(): Promise<AdminDashboardData> {
  if (!isSupabaseConfigured()) {
    return {
      configured: false,
      profile: VERIFIED_PROFILE,
      projects: VERIFIED_PROJECTS,
      skills: VERIFIED_SKILLS,
      education: VERIFIED_EDUCATION,
      hackathonsLeadership: VERIFIED_HACKATHONS_LEADERSHIP,
      certificates: VERIFIED_CERTIFICATES,
      resumeDocument: VERIFIED_RESUME_DOCUMENT,
      siteSettings: VERIFIED_SITE_SETTINGS,
      mediaAssets: [],
    };
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return {
      configured: false,
      profile: VERIFIED_PROFILE,
      projects: VERIFIED_PROJECTS,
      skills: VERIFIED_SKILLS,
      education: VERIFIED_EDUCATION,
      hackathonsLeadership: VERIFIED_HACKATHONS_LEADERSHIP,
      certificates: VERIFIED_CERTIFICATES,
      resumeDocument: VERIFIED_RESUME_DOCUMENT,
      siteSettings: VERIFIED_SITE_SETTINGS,
      mediaAssets: [],
    };
  }

  const [
    profileRes,
    projectsRes,
    mediaRes,
    skillsRes,
    educationRes,
    hackathonsRes,
    certificatesRes,
    resumeRes,
    settingsRes,
    assetsRes,
  ] = await Promise.all([
    supabase.from("profile").select("*").limit(1).maybeSingle(),
    supabase.from("projects").select("*").order("sort_order", { ascending: true }),
    supabase
      .from("project_media")
      .select("*")
      .order("sort_order", { ascending: true }),
    supabase.from("skills").select("*").order("sort_order", { ascending: true }),
    supabase
      .from("education")
      .select("*")
      .order("sort_order", { ascending: true }),
    supabase
      .from("hackathons_leadership")
      .select("*")
      .order("sort_order", { ascending: true }),
    supabase
      .from("certificates")
      .select("*")
      .order("sort_order", { ascending: true }),
    supabase
      .from("documents")
      .select("*")
      .eq("doc_key", "resume")
      .limit(1)
      .maybeSingle(),
    supabase.from("site_settings").select("*").limit(1).maybeSingle(),
    supabase
      .from("media_assets")
      .select("*")
      .order("created_at", { ascending: false }),
  ]);

  const mediaByProject = new Map<string, ProjectMediaRecord[]>();
  if (Array.isArray(mediaRes.data)) {
    for (const item of mediaRes.data as ProjectMediaRecord[]) {
      const current = mediaByProject.get(item.project_id) ?? [];
      current.push(item);
      mediaByProject.set(item.project_id, current);
    }
  }

  return {
    configured: true,
    profile: (profileRes.data as ProfileRecord | null) ?? VERIFIED_PROFILE,
    projects: ((projectsRes.data as ProjectRecord[] | null) ?? []).map((p) => ({
      ...p,
      user_flow: normalizeStringList(p.user_flow),
      tech_stack: normalizeStringList(p.tech_stack),
      implementation_details: normalizeStringList(p.implementation_details),
      media: mediaByProject.get(p.id) ?? [],
    })),
    skills: ((skillsRes.data as SkillGroupRecord[] | null) ?? []).map((s) => ({
      ...s,
      items: normalizeStringList(s.items),
    })),
    education: (educationRes.data as EducationRecord[] | null) ?? [],
    hackathonsLeadership: (
      (hackathonsRes.data as HackathonLeadershipRecord[] | null) ?? []
    ).map((h) => ({
      ...h,
      details: normalizeStringList(h.details),
    })),
    certificates: (certificatesRes.data as CertificateRecord[] | null) ?? [],
    resumeDocument:
      (resumeRes.data as DocumentRecord | null) ?? VERIFIED_RESUME_DOCUMENT,
    siteSettings:
      (settingsRes.data as SiteSettingsRecord | null) ?? VERIFIED_SITE_SETTINGS,
    mediaAssets: (assetsRes.data as MediaAssetRecord[] | null) ?? [],
  };
}
