"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdminApi } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import {
  sanitizeColorHex,
  sanitizeEmail,
  sanitizeFilename,
  sanitizeHttpUrl,
  sanitizeImageRef,
  sanitizeOptionalText,
  sanitizePhone,
  sanitizeSlug,
  sanitizeStatus,
  sanitizeStringArray,
  sanitizeText,
} from "@/lib/validation";

export interface ActionResult {
  ok: boolean;
  message: string;
}

async function getAuthedClient() {
  await requireAdminApi();
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    throw new Error("Supabase environment variables are not configured.");
  }
  return supabase;
}

function revalidateAll() {
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/projects/[slug]", "page");
}

export async function signOutAction() {
  const supabase = await createServerSupabaseClient();
  if (supabase) {
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}

export async function updateProfileAction(input: {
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
}): Promise<ActionResult> {
  try {
    const supabase = await getAuthedClient();
    const name = sanitizeText(input.name, 120);
    const headline = sanitizeText(input.headline, 220);
    if (!name || !headline) {
      return { ok: false, message: "Name and headline are required." };
    }

    const { error } = await supabase
      .from("profile")
      .update({
        name,
        headline,
        hero_intro: sanitizeText(input.hero_intro, 800),
        cta_card_blurb: sanitizeText(input.cta_card_blurb, 500),
        location: sanitizeText(input.location, 120) || "Mumbai, Maharashtra",
        profile_image_url: sanitizeImageRef(input.profile_image_url),
        beyond_tech_title:
          sanitizeText(input.beyond_tech_title, 120) || "Beyond Technology",
        beyond_tech_bio: sanitizeText(input.beyond_tech_bio, 2500),
        beyond_tech_published: Boolean(input.beyond_tech_published),
      })
      .eq("id", input.id);

    if (error) return { ok: false, message: error.message };
    revalidateAll();
    return { ok: true, message: "Profile updated." };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to update profile.",
    };
  }
}

export async function upsertProjectAction(input: {
  id?: string;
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
  status: string;
  review_note: string | null;
}): Promise<ActionResult> {
  try {
    const supabase = await getAuthedClient();
    const title = sanitizeText(input.title, 160);
    if (!title) {
      return { ok: false, message: "Project title is required." };
    }
    const slug = sanitizeSlug(input.slug || title);

    const payload = {
      slug,
      title,
      context: sanitizeText(input.context, 160) || "Project",
      project_type: sanitizeText(input.project_type, 160) || "Software Project",
      summary: sanitizeText(input.summary, 600),
      problem: sanitizeText(input.problem, 1600),
      solution: sanitizeText(input.solution, 1600),
      user_flow: sanitizeStringArray(input.user_flow, 15),
      tech_stack: sanitizeStringArray(input.tech_stack, 25),
      implementation_details: sanitizeStringArray(
        input.implementation_details,
        20
      ),
      outcome: sanitizeText(input.outcome, 1000),
      repo_url: sanitizeHttpUrl(input.repo_url),
      live_url: sanitizeHttpUrl(input.live_url),
      cover_image_url: sanitizeHttpUrl(input.cover_image_url),
      cursor_color: sanitizeColorHex(input.cursor_color, "#47BEAE"),
      sort_order: Number.isFinite(input.sort_order) ? input.sort_order : 0,
      status: sanitizeStatus(input.status),
      review_note: sanitizeOptionalText(input.review_note, 500),
    };

    const { error } = input.id
      ? await supabase.from("projects").update(payload).eq("id", input.id)
      : await supabase.from("projects").insert(payload);

    if (error) return { ok: false, message: error.message };
    revalidateAll();
    return {
      ok: true,
      message: input.id ? "Project updated." : "Project created.",
    };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to save project.",
    };
  }
}

export async function deleteProjectAction(id: string): Promise<ActionResult> {
  try {
    const supabase = await getAuthedClient();
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) return { ok: false, message: error.message };
    revalidateAll();
    return { ok: true, message: "Project deleted." };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to delete project.",
    };
  }
}

export async function addProjectMediaAction(input: {
  project_id: string;
  url: string;
  alt_text: string;
  caption: string | null;
  media_type: "image" | "diagram";
}): Promise<ActionResult> {
  try {
    const supabase = await getAuthedClient();
    const url = sanitizeHttpUrl(input.url);
    if (!url) return { ok: false, message: "Valid image URL is required." };

    const { error } = await supabase.from("project_media").insert({
      project_id: input.project_id,
      url,
      alt_text: sanitizeText(input.alt_text, 200) || "Project media",
      caption: sanitizeOptionalText(input.caption, 300),
      media_type: input.media_type === "diagram" ? "diagram" : "image",
      sort_order: 0,
    });

    if (error) return { ok: false, message: error.message };
    revalidateAll();
    return { ok: true, message: "Media attached to project." };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to attach media.",
    };
  }
}

export async function deleteProjectMediaAction(
  id: string
): Promise<ActionResult> {
  try {
    const supabase = await getAuthedClient();
    const { error } = await supabase
      .from("project_media")
      .delete()
      .eq("id", id);
    if (error) return { ok: false, message: error.message };
    revalidateAll();
    return { ok: true, message: "Project media removed." };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to remove media.",
    };
  }
}

export async function upsertSkillAction(input: {
  id?: string;
  category: string;
  items: string[];
  sort_order: number;
  status: string;
}): Promise<ActionResult> {
  try {
    const supabase = await getAuthedClient();
    const category = sanitizeText(input.category, 120);
    if (!category) return { ok: false, message: "Category is required." };

    const payload = {
      category,
      items: sanitizeStringArray(input.items, 30),
      sort_order: Number.isFinite(input.sort_order) ? input.sort_order : 0,
      status: sanitizeStatus(input.status),
    };

    const { error } = input.id
      ? await supabase.from("skills").update(payload).eq("id", input.id)
      : await supabase.from("skills").insert(payload);

    if (error) return { ok: false, message: error.message };
    revalidateAll();
    return { ok: true, message: "Skill group saved." };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to save skill.",
    };
  }
}

export async function deleteSkillAction(id: string): Promise<ActionResult> {
  try {
    const supabase = await getAuthedClient();
    const { error } = await supabase.from("skills").delete().eq("id", id);
    if (error) return { ok: false, message: error.message };
    revalidateAll();
    return { ok: true, message: "Skill group deleted." };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to delete skill.",
    };
  }
}

export async function upsertEducationAction(input: {
  id?: string;
  institution: string;
  degree: string;
  field: string | null;
  period: string;
  grade: string | null;
  sort_order: number;
  status: string;
}): Promise<ActionResult> {
  try {
    const supabase = await getAuthedClient();
    const institution = sanitizeText(input.institution, 200);
    const degree = sanitizeText(input.degree, 160);
    const period = sanitizeText(input.period, 80);
    if (!institution || !degree || !period) {
      return {
        ok: false,
        message: "Institution, degree, and period are required.",
      };
    }

    const payload = {
      institution,
      degree,
      field: sanitizeOptionalText(input.field, 160),
      period,
      grade: sanitizeOptionalText(input.grade, 80),
      sort_order: Number.isFinite(input.sort_order) ? input.sort_order : 0,
      status: sanitizeStatus(input.status),
    };

    const { error } = input.id
      ? await supabase.from("education").update(payload).eq("id", input.id)
      : await supabase.from("education").insert(payload);

    if (error) return { ok: false, message: error.message };
    revalidateAll();
    return { ok: true, message: "Education entry saved." };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to save education.",
    };
  }
}

export async function deleteEducationAction(id: string): Promise<ActionResult> {
  try {
    const supabase = await getAuthedClient();
    const { error } = await supabase.from("education").delete().eq("id", id);
    if (error) return { ok: false, message: error.message };
    revalidateAll();
    return { ok: true, message: "Education entry deleted." };
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error ? err.message : "Failed to delete education.",
    };
  }
}

export async function upsertHackathonLeadershipAction(input: {
  id?: string;
  kind: "hackathon" | "leadership";
  title: string;
  role: string | null;
  period: string;
  description: string;
  details: string[];
  media_url: string | null;
  sort_order: number;
  status: string;
  review_note: string | null;
}): Promise<ActionResult> {
  try {
    const supabase = await getAuthedClient();
    const title = sanitizeText(input.title, 200);
    const period = sanitizeText(input.period, 80);
    if (!title || !period) {
      return { ok: false, message: "Title and period are required." };
    }

    const payload = {
      kind: input.kind === "leadership" ? "leadership" : "hackathon",
      title,
      role: sanitizeOptionalText(input.role, 120),
      period,
      description: sanitizeText(input.description, 1000),
      details: sanitizeStringArray(input.details, 10),
      media_url: sanitizeHttpUrl(input.media_url),
      sort_order: Number.isFinite(input.sort_order) ? input.sort_order : 0,
      status: sanitizeStatus(input.status),
      review_note: sanitizeOptionalText(input.review_note, 500),
    };

    const { error } = input.id
      ? await supabase
          .from("hackathons_leadership")
          .update(payload)
          .eq("id", input.id)
      : await supabase.from("hackathons_leadership").insert(payload);

    if (error) return { ok: false, message: error.message };
    revalidateAll();
    return { ok: true, message: "Entry saved." };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to save entry.",
    };
  }
}

export async function deleteHackathonLeadershipAction(
  id: string
): Promise<ActionResult> {
  try {
    const supabase = await getAuthedClient();
    const { error } = await supabase
      .from("hackathons_leadership")
      .delete()
      .eq("id", id);
    if (error) return { ok: false, message: error.message };
    revalidateAll();
    return { ok: true, message: "Entry deleted." };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to delete entry.",
    };
  }
}

export async function upsertCertificateAction(input: {
  id?: string;
  title: string;
  issuer: string;
  file_url: string | null;
  file_type: "image" | "pdf" | null;
  sort_order: number;
  status: string;
  review_note: string | null;
}): Promise<ActionResult> {
  try {
    const supabase = await getAuthedClient();
    const title = sanitizeText(input.title, 180);
    const issuer = sanitizeText(input.issuer, 120);
    if (!title || !issuer) {
      return { ok: false, message: "Certificate title and issuer are required." };
    }

    const cleanUrl = sanitizeHttpUrl(input.file_url);
    const payload = {
      title,
      issuer,
      file_url: cleanUrl,
      file_type: cleanUrl
        ? input.file_type === "pdf"
          ? "pdf"
          : "image"
        : null,
      sort_order: Number.isFinite(input.sort_order) ? input.sort_order : 0,
      status: sanitizeStatus(input.status),
      review_note: sanitizeOptionalText(input.review_note, 500),
    };

    const { error } = input.id
      ? await supabase.from("certificates").update(payload).eq("id", input.id)
      : await supabase.from("certificates").insert(payload);

    if (error) return { ok: false, message: error.message };
    revalidateAll();
    return { ok: true, message: "Certificate saved." };
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error ? err.message : "Failed to save certificate.",
    };
  }
}

export async function deleteCertificateAction(
  id: string
): Promise<ActionResult> {
  try {
    const supabase = await getAuthedClient();
    const { error } = await supabase.from("certificates").delete().eq("id", id);
    if (error) return { ok: false, message: error.message };
    revalidateAll();
    return { ok: true, message: "Certificate deleted." };
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error ? err.message : "Failed to delete certificate.",
    };
  }
}

export async function updateResumeDocumentAction(input: {
  file_url: string | null;
  storage_path: string | null;
  download_filename: string;
  file_size_bytes: number | null;
}): Promise<ActionResult> {
  try {
    const supabase = await getAuthedClient();
    const downloadFilename = sanitizeFilename(
      input.download_filename,
      "Sushant_Nirate_Resume.pdf"
    );

    const { error } = await supabase
      .from("documents")
      .upsert(
        {
          doc_key: "resume",
          file_url: sanitizeHttpUrl(input.file_url),
          storage_path: sanitizeOptionalText(input.storage_path, 300),
          download_filename: downloadFilename,
          file_size_bytes: input.file_size_bytes ?? null,
        },
        { onConflict: "doc_key" }
      );

    if (error) return { ok: false, message: error.message };
    revalidateAll();
    return { ok: true, message: "Resume document settings updated." };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to update resume.",
    };
  }
}

export async function updateSiteSettingsAction(input: {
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
  nav_labels: import("@/types/portfolio").NavLabels;
}): Promise<ActionResult> {
  try {
    const supabase = await getAuthedClient();
    const driveUrl = sanitizeHttpUrl(input.drive_folder_url);
    const githubUrl = sanitizeHttpUrl(input.github_url);
    const linkedinUrl = sanitizeHttpUrl(input.linkedin_url);

    if (!driveUrl || !githubUrl || !linkedinUrl) {
      return {
        ok: false,
        message: "Valid http/https URLs are required for Drive, GitHub, and LinkedIn.",
      };
    }

    const email = sanitizeEmail(input.contact_email);
    const phone = sanitizePhone(input.contact_phone);

    const cleanNavLabels: Record<string, string> = {};
    for (const [k, v] of Object.entries(input.nav_labels || {})) {
      cleanNavLabels[sanitizeText(k, 40)] = sanitizeText(v, 40);
    }

    const { error } = await supabase
      .from("site_settings")
      .update({
        drive_folder_url: driveUrl,
        contact_email: email,
        contact_phone: phone,
        github_url: githubUrl,
        linkedin_url: linkedinUrl,
        seo_title: sanitizeText(input.seo_title, 160),
        seo_description: sanitizeText(input.seo_description, 320),
        og_image_url: sanitizeHttpUrl(input.og_image_url),
        footer_tagline: sanitizeText(input.footer_tagline, 200),
        theme_accent: sanitizeColorHex(input.theme_accent, "#DE6D3E"),
        nav_labels: cleanNavLabels,
      })
      .eq("id", input.id);

    if (error) return { ok: false, message: error.message };
    revalidateAll();
    return { ok: true, message: "Site settings saved." };
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error ? err.message : "Failed to save site settings.",
    };
  }
}

export async function reorderItemAction(input: {
  table: "projects" | "skills" | "education" | "hackathons_leadership" | "certificates";
  items: { id: string; sort_order: number }[];
}): Promise<ActionResult> {
  try {
    const supabase = await getAuthedClient();
    for (const item of input.items) {
      const { error } = await supabase
        .from(input.table)
        .update({ sort_order: item.sort_order })
        .eq("id", item.id);
      if (error) return { ok: false, message: error.message };
    }
    revalidateAll();
    return { ok: true, message: "Order updated." };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to reorder items.",
    };
  }
}

export async function deleteMediaAssetAction(
  id: string,
  bucket: "public-assets" | "admin-drafts",
  storagePath: string
): Promise<ActionResult> {
  try {
    const supabase = await getAuthedClient();
    await supabase.storage.from(bucket).remove([storagePath]);
    const { error } = await supabase.from("media_assets").delete().eq("id", id);
    if (error) return { ok: false, message: error.message };
    revalidateAll();
    return { ok: true, message: "Asset deleted." };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to delete asset.",
    };
  }
}
