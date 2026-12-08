"use client";

import React, { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Award,
  Briefcase,
  CheckCircle2,
  Code2,
  ExternalLink,
  FileText,
  FolderOpen,
  GraduationCap,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Mail,
  Plus,
  Settings,
  Trash2,
  Trophy,
  User,
} from "lucide-react";
import type { AdminDashboardData } from "@/lib/portfolio-data";
import type {
  CertificateRecord,
  EducationRecord,
  HackathonLeadershipRecord,
  ProjectRecord,
  PublishStatus,
  SkillGroupRecord,
} from "@/types/portfolio";
import { formatBytes } from "@/lib/validation";
import {
  addProjectMediaAction,
  deleteCertificateAction,
  deleteEducationAction,
  deleteHackathonLeadershipAction,
  deleteMediaAssetAction,
  deleteProjectAction,
  deleteProjectMediaAction,
  deleteSkillAction,
  reorderItemAction,
  signOutAction,
  updateProfileAction,
  updateResumeDocumentAction,
  updateSiteSettingsAction,
  upsertCertificateAction,
  upsertEducationAction,
  upsertHackathonLeadershipAction,
  upsertProjectAction,
  upsertSkillAction,
  type ActionResult,
} from "@/app/admin/actions";
import { FileUploadControl } from "./FileUploadControl";
import { HeartIcon } from "@/components/portfolio/Illustrations";

type AdminTab =
  | "overview"
  | "profile"
  | "projects"
  | "skills"
  | "education"
  | "hackathons"
  | "certificates"
  | "drive"
  | "resume"
  | "contact"
  | "media"
  | "settings";

const TABS: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
  { id: "overview", label: "Dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
  { id: "profile", label: "Profile", icon: <User className="w-4 h-4" /> },
  { id: "projects", label: "Projects", icon: <Briefcase className="w-4 h-4" /> },
  { id: "skills", label: "Skills", icon: <Code2 className="w-4 h-4" /> },
  { id: "education", label: "Education", icon: <GraduationCap className="w-4 h-4" /> },
  { id: "hackathons", label: "Hackathons", icon: <Trophy className="w-4 h-4" /> },
  { id: "certificates", label: "Certificates", icon: <Award className="w-4 h-4" /> },
  { id: "drive", label: "Google Drive", icon: <FolderOpen className="w-4 h-4" /> },
  { id: "resume", label: "Resume PDF", icon: <FileText className="w-4 h-4" /> },
  { id: "contact", label: "Contact", icon: <Mail className="w-4 h-4" /> },
  { id: "media", label: "Media Gallery", icon: <ImageIcon className="w-4 h-4" /> },
  { id: "settings", label: "Site Settings", icon: <Settings className="w-4 h-4" /> },
];

export function AdminDashboardClient({
  initialData,
  adminEmail,
}: {
  initialData: AdminDashboardData;
  adminEmail: string;
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [isPending, startTransition] = useTransition();
  const [banner, setBanner] = useState<ActionResult | null>(null);

  // Local editable state synced from server snapshot
  const [profile, setProfile] = useState(initialData.profile);
  const [settings, setSettings] = useState(initialData.siteSettings);
  const [resumeDoc, setResumeDoc] = useState(initialData.resumeDocument);

  const [editingProject, setEditingProject] = useState<Partial<ProjectRecord> | null>(
    null
  );
  const [editingSkill, setEditingSkill] = useState<Partial<SkillGroupRecord> | null>(
    null
  );
  const [editingEdu, setEditingEdu] = useState<Partial<EducationRecord> | null>(
    null
  );
  const [editingHack, setEditingHack] =
    useState<Partial<HackathonLeadershipRecord> | null>(null);
  const [editingCert, setEditingCert] =
    useState<Partial<CertificateRecord> | null>(null);

  const [projectMediaAlt, setProjectMediaAlt] = useState("");
  const [projectMediaCaption, setProjectMediaCaption] = useState("");

  const runAction = (fn: () => Promise<ActionResult>) => {
    setBanner(null);
    startTransition(async () => {
      const result = await fn();
      setBanner(result);
      if (result.ok) {
        router.refresh();
      }
    });
  };

  const confirmAndRun = (promptText: string, fn: () => Promise<ActionResult>) => {
    if (!window.confirm(promptText)) return;
    runAction(fn);
  };

  const swapOrder = <T extends { id: string; sort_order: number }>(
    table:
      | "projects"
      | "skills"
      | "education"
      | "hackathons_leadership"
      | "certificates",
    list: T[],
    index: number,
    direction: -1 | 1
  ) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= list.length) return;
    const updated = [...list];
    const [moved] = updated.splice(index, 1);
    updated.splice(targetIdx, 0, moved);
    const payload = updated.map((item, idx) => ({ id: item.id, sort_order: idx + 1 }));
    runAction(() => reorderItemAction({ table, items: payload }));
  };

  const publishedProjects = initialData.projects.filter(
    (p) => p.status === "published"
  );
  const draftProjects = initialData.projects.filter((p) => p.status === "draft");

  return (
    <div className="min-h-screen bg-brand-tan text-brand-black flex flex-col">
      {/* Top Bar */}
      <header className="bg-brand-black text-brand-tan px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b-2 border-brand-orange">
        <div className="flex items-center gap-3">
          <HeartIcon className="w-5 h-5" color="#DE6D3E" />
          <div>
            <div className="font-display-condensed text-2xl font-extrabold tracking-wide">
              PORTFOLIO CMS
            </div>
            <div className="text-xs text-brand-tan/70">
              Signed in as {adminEmail}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider bg-brand-tan text-brand-black hover:bg-brand-yellow transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Preview Public Site
          </Link>
          <form action={signOutAction}>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider border border-brand-tan/30 text-brand-tan hover:border-brand-orange hover:text-brand-orange transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              Log Out
            </button>
          </form>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12">
        {/* Sidebar Navigation (12 Modules) */}
        <nav
          aria-label="Admin dashboard modules"
          className="lg:col-span-3 xl:col-span-2 bg-brand-black text-brand-tan p-4 border-b lg:border-b-0 lg:border-r border-brand-tan/15"
        >
          <div className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setBanner(null);
                }}
                className={`flex items-center gap-2.5 px-3 py-2.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap text-left transition-colors ${
                  activeTab === tab.id
                    ? "bg-brand-orange text-brand-black"
                    : "text-brand-tan/80 hover:bg-brand-black-hover hover:text-brand-tan"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </nav>

        {/* Main Workspace */}
        <main className="lg:col-span-9 xl:col-span-10 p-6 sm:p-8 max-w-5xl w-full space-y-6">
          {banner && (
            <div
              role="status"
              className={`p-4 border-2 flex items-center gap-3 text-sm font-medium ${
                banner.ok
                  ? "bg-emerald-50 border-emerald-700 text-emerald-950"
                  : "bg-red-50 border-red-700 text-red-950"
              }`}
            >
              {banner.ok ? (
                <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-700" />
              ) : (
                <AlertTriangle className="w-5 h-5 shrink-0 text-red-700" />
              )}
              <span>{banner.message}</span>
            </div>
          )}

          {/* 1. OVERVIEW DASHBOARD */}
          {activeTab === "overview" && (
            <section className="space-y-6">
              <div>
                <h1 className="font-display-condensed text-4xl font-extrabold">
                  CONTENT OVERVIEW
                </h1>
                <p className="text-sm text-brand-black/75 mt-1">
                  Manage published sections, review unpublished drafts, and upload
                  verified assets.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-4 bg-white border-2 border-brand-black">
                  <div className="text-xs uppercase tracking-wider text-brand-black/65">
                    Published Projects
                  </div>
                  <div className="font-display-condensed text-4xl font-extrabold text-brand-orange mt-1">
                    {publishedProjects.length}
                  </div>
                </div>
                <div className="p-4 bg-white border-2 border-brand-black">
                  <div className="text-xs uppercase tracking-wider text-brand-black/65">
                    Draft Projects
                  </div>
                  <div className="font-display-condensed text-4xl font-extrabold mt-1">
                    {draftProjects.length}
                  </div>
                </div>
                <div className="p-4 bg-white border-2 border-brand-black">
                  <div className="text-xs uppercase tracking-wider text-brand-black/65">
                    Certificates
                  </div>
                  <div className="font-display-condensed text-4xl font-extrabold mt-1">
                    {initialData.certificates.length}
                  </div>
                </div>
                <div className="p-4 bg-white border-2 border-brand-black">
                  <div className="text-xs uppercase tracking-wider text-brand-black/65">
                    Resume PDF
                  </div>
                  <div className="font-display-condensed text-2xl font-extrabold mt-2 text-brand-black">
                    {resumeDoc.file_url ? "Uploaded" : "Pending Upload"}
                  </div>
                </div>
              </div>

              {/* Owner Verification Checklist */}
              <div className="bg-brand-yellow/35 border-2 border-brand-black p-5 space-y-3">
                <h2 className="font-display-condensed text-2xl font-extrabold">
                  ITEMS AWAITING OWNER VERIFICATION
                </h2>
                <ul className="space-y-2 text-sm list-disc pl-5">
                  <li>
                    <strong>Resume PDF:</strong>{" "}
                    {resumeDoc.file_url
                      ? `Active (${resumeDoc.download_filename})`
                      : "No PDF uploaded yet. Upload your PDF in the Resume PDF tab or place public/documents/resume.pdf in the project."}
                  </li>
                  <li>
                    <strong>Unverified Draft Projects ({draftProjects.length}):</strong>{" "}
                    GovHealth-SLM / AI Sarthi DB, Classroom Behaviour Detection
                    (YOLO12m), Volunteer/community platform, and Resume screening
                    dashboard remain hidden as drafts until verified.
                  </li>
                  <li>
                    <strong>Certificate Spellings:</strong> Review{" "}
                    <code>Java Programing | NPTL</code>,{" "}
                    <code>Machine Learning | MathLab</code>, and{" "}
                    <code>Get Start with DEVOPS | AWS</code> in the Certificates tab.
                  </li>
                  <li>
                    <strong>Technical Council wording:</strong> Source resume says
                    &ldquo;200 over participants&rdquo;; confirm whether to publish
                    &ldquo;200+ participants&rdquo; in Hackathons &amp; Leadership.
                  </li>
                  <li>
                    <strong>Beyond Technology section:</strong> Currently{" "}
                    {profile.beyond_tech_published ? "Published" : "Unpublished (Draft)"}.
                  </li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab("resume")}
                  className="bd-btn text-sm"
                >
                  <span>Upload Resume PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("projects")}
                  className="bd-btn bd-btn--orange text-sm"
                >
                  <span>Manage Projects</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("certificates")}
                  className="bd-btn bd-btn--tan border border-brand-black text-sm"
                >
                  <span>Verify Certificates</span>
                </button>
              </div>
            </section>
          )}

          {/* 2. PROFILE MANAGER */}
          {activeTab === "profile" && (
            <section className="bg-white border-2 border-brand-black p-6 space-y-5">
              <h1 className="font-display-condensed text-3xl font-extrabold">
                PROFILE MANAGER
              </h1>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase mb-1">
                    Full Name *
                  </label>
                  <input
                    value={profile.name}
                    onChange={(e) =>
                      setProfile({ ...profile, name: e.target.value })
                    }
                    className="w-full px-3 py-2 border-2 border-brand-black"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase mb-1">
                    Location
                  </label>
                  <input
                    value={profile.location}
                    onChange={(e) =>
                      setProfile({ ...profile, location: e.target.value })
                    }
                    className="w-full px-3 py-2 border-2 border-brand-black"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase mb-1">
                  Positioning Headline *
                </label>
                <input
                  value={profile.headline}
                  onChange={(e) =>
                    setProfile({ ...profile, headline: e.target.value })
                  }
                  className="w-full px-3 py-2 border-2 border-brand-black"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase mb-1">
                  Hero Introduction
                </label>
                <textarea
                  rows={3}
                  value={profile.hero_intro}
                  onChange={(e) =>
                    setProfile({ ...profile, hero_intro: e.target.value })
                  }
                  className="w-full px-3 py-2 border-2 border-brand-black"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase mb-1">
                  Hero CTA Card Blurb
                </label>
                <textarea
                  rows={2}
                  value={profile.cta_card_blurb}
                  onChange={(e) =>
                    setProfile({ ...profile, cta_card_blurb: e.target.value })
                  }
                  className="w-full px-3 py-2 border-2 border-brand-black"
                />
              </div>

              <div className="p-4 bg-brand-tan border border-brand-black space-y-3">
                <div className="text-xs font-bold uppercase">
                  Profile Image (Optional Desktop Editorial Portrait)
                </div>
                {profile.profile_image_url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={profile.profile_image_url}
                    alt="Profile preview"
                    className="h-28 w-28 object-cover border border-brand-black"
                  />
                )}
                <div className="flex flex-wrap items-center gap-3">
                  <FileUploadControl
                    label="Upload Profile Image"
                    accept="image/png,image/jpeg,image/webp"
                    category="profile"
                    onUploaded={(res) =>
                      setProfile({ ...profile, profile_image_url: res.url })
                    }
                  />
                  {profile.profile_image_url && (
                    <button
                      type="button"
                      onClick={() =>
                        setProfile({ ...profile, profile_image_url: null })
                      }
                      className="text-xs underline text-red-700"
                    >
                      Remove Image
                    </button>
                  )}
                </div>
              </div>

              <div className="p-4 bg-brand-tan border-2 border-brand-black space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-display-condensed text-xl font-bold">
                    BEYOND TECHNOLOGY SECTION
                  </span>
                  <label className="inline-flex items-center gap-2 text-xs font-bold uppercase cursor-pointer">
                    <input
                      type="checkbox"
                      checked={profile.beyond_tech_published}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          beyond_tech_published: e.target.checked,
                        })
                      }
                    />
                    Publish on Public Site
                  </label>
                </div>
                <input
                  value={profile.beyond_tech_title}
                  onChange={(e) =>
                    setProfile({ ...profile, beyond_tech_title: e.target.value })
                  }
                  placeholder="Section Title"
                  className="w-full px-3 py-2 border border-brand-black bg-white"
                />
                <textarea
                  rows={4}
                  value={profile.beyond_tech_bio}
                  onChange={(e) =>
                    setProfile({ ...profile, beyond_tech_bio: e.target.value })
                  }
                  placeholder="Write verified personal notes, hobbies, or collaboration interests..."
                  className="w-full px-3 py-2 border border-brand-black bg-white"
                />
              </div>

              <button
                type="button"
                disabled={isPending}
                onClick={() => runAction(() => updateProfileAction(profile))}
                className="bd-btn"
              >
                <span>{isPending ? "Saving..." : "Save Profile"}</span>
              </button>
            </section>
          )}

          {/* 3. PROJECTS MANAGER */}
          {activeTab === "projects" && (
            <section className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="font-display-condensed text-3xl font-extrabold">
                  PROJECTS MANAGER
                </h1>
                <button
                  type="button"
                  onClick={() =>
                    setEditingProject({
                      slug: "",
                      title: "",
                      context: "",
                      project_type: "",
                      summary: "",
                      problem: "",
                      solution: "",
                      user_flow: [],
                      tech_stack: [],
                      implementation_details: [],
                      outcome: "",
                      repo_url: null,
                      live_url: null,
                      cover_image_url: null,
                      cursor_color: "#47BEAE",
                      sort_order: initialData.projects.length + 1,
                      status: "draft",
                      review_note: null,
                    })
                  }
                  className="bd-btn text-sm"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Plus className="w-4 h-4" /> New Project
                  </span>
                </button>
              </div>

              {editingProject && (
                <div className="bg-white border-2 border-brand-black p-6 space-y-4 shadow-[6px_6px_0px_#1C1C1C]">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display-condensed text-2xl font-bold">
                      {editingProject.id ? "EDIT PROJECT" : "CREATE PROJECT"}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setEditingProject(null)}
                      className="text-xs underline"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase mb-1">
                        Title *
                      </label>
                      <input
                        value={editingProject.title || ""}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            title: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border-2 border-brand-black"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase mb-1">
                        URL Slug *
                      </label>
                      <input
                        value={editingProject.slug || ""}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            slug: e.target.value,
                          })
                        }
                        placeholder="authvalidator"
                        className="w-full px-3 py-2 border-2 border-brand-black"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase mb-1">
                        Context
                      </label>
                      <input
                        value={editingProject.context || ""}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            context: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border-2 border-brand-black"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase mb-1">
                        Project Type
                      </label>
                      <input
                        value={editingProject.project_type || ""}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            project_type: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border-2 border-brand-black"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase mb-1">
                      Summary
                    </label>
                    <textarea
                      rows={2}
                      value={editingProject.summary || ""}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          summary: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border-2 border-brand-black"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase mb-1">
                        Problem
                      </label>
                      <textarea
                        rows={3}
                        value={editingProject.problem || ""}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            problem: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border-2 border-brand-black"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase mb-1">
                        Solution
                      </label>
                      <textarea
                        rows={3}
                        value={editingProject.solution || ""}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            solution: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border-2 border-brand-black"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase mb-1">
                        Tech Stack (comma separated)
                      </label>
                      <textarea
                        rows={3}
                        value={(editingProject.tech_stack || []).join(", ")}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            tech_stack: e.target.value
                              .split(",")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        className="w-full px-3 py-2 border-2 border-brand-black text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase mb-1">
                        User Flow (one step per line)
                      </label>
                      <textarea
                        rows={3}
                        value={(editingProject.user_flow || []).join("\n")}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            user_flow: e.target.value
                              .split("\n")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        className="w-full px-3 py-2 border-2 border-brand-black text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase mb-1">
                        Key Implementation Details (one per line)
                      </label>
                      <textarea
                        rows={3}
                        value={(
                          editingProject.implementation_details || []
                        ).join("\n")}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            implementation_details: e.target.value
                              .split("\n")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        className="w-full px-3 py-2 border-2 border-brand-black text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase mb-1">
                      Outcome (Verified facts only)
                    </label>
                    <input
                      value={editingProject.outcome || ""}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          outcome: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border-2 border-brand-black"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase mb-1">
                        Repository URL
                      </label>
                      <input
                        value={editingProject.repo_url || ""}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            repo_url: e.target.value || null,
                          })
                        }
                        className="w-full px-3 py-2 border-2 border-brand-black"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase mb-1">
                        Live URL
                      </label>
                      <input
                        value={editingProject.live_url || ""}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            live_url: e.target.value || null,
                          })
                        }
                        className="w-full px-3 py-2 border-2 border-brand-black"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase mb-1">
                        Status
                      </label>
                      <select
                        value={editingProject.status || "draft"}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            status: e.target.value as PublishStatus,
                          })
                        }
                        className="w-full px-3 py-2 border-2 border-brand-black bg-white"
                      >
                        <option value="draft">Draft (Hidden)</option>
                        <option value="published">Published (Public)</option>
                        <option value="archived">Archived</option>
                      </select>
                    </div>
                  </div>

                  <div className="p-4 bg-brand-tan border border-brand-black space-y-3">
                    <div className="text-xs font-bold uppercase">
                      Project Cover Image
                    </div>
                    {editingProject.cover_image_url && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={editingProject.cover_image_url}
                        alt="Project cover"
                        className="h-32 w-auto object-cover border border-brand-black"
                      />
                    )}
                    <FileUploadControl
                      label="Upload Cover Screenshot"
                      accept="image/png,image/jpeg,image/webp"
                      category="project"
                      onUploaded={(res) =>
                        setEditingProject({
                          ...editingProject,
                          cover_image_url: res.url,
                        })
                      }
                    />
                  </div>

                  {editingProject.id && (
                    <div className="p-4 bg-brand-tan border border-brand-black space-y-3">
                      <div className="text-xs font-bold uppercase">
                        Additional Gallery Screenshots / Diagrams
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          value={projectMediaAlt}
                          onChange={(e) => setProjectMediaAlt(e.target.value)}
                          placeholder="Image alt text"
                          className="px-3 py-1.5 bg-white border border-brand-black text-sm"
                        />
                        <input
                          value={projectMediaCaption}
                          onChange={(e) => setProjectMediaCaption(e.target.value)}
                          placeholder="Optional caption"
                          className="px-3 py-1.5 bg-white border border-brand-black text-sm"
                        />
                      </div>
                      <FileUploadControl
                        label="Upload & Attach Gallery Image"
                        accept="image/png,image/jpeg,image/webp"
                        category="project"
                        onUploaded={(res) => {
                          if (!editingProject.id) return;
                          runAction(() =>
                            addProjectMediaAction({
                              project_id: editingProject.id!,
                              url: res.url,
                              alt_text:
                                projectMediaAlt ||
                                `${editingProject.title} screenshot`,
                              caption: projectMediaCaption || null,
                              media_type: "image",
                            })
                          );
                        }}
                      />

                      {(editingProject.media || []).length > 0 && (
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                          {(editingProject.media || []).map((m) => (
                            <div
                              key={m.id}
                              className="border border-brand-black bg-white p-2 space-y-1.5"
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={m.url}
                                alt={m.alt_text}
                                className="h-24 w-full object-cover"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  confirmAndRun("Remove this media attachment?", () =>
                                    deleteProjectMediaAction(m.id)
                                  )
                                }
                                className="text-xs text-red-700 underline"
                              >
                                Remove
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex gap-3">
                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() =>
                        runAction(async () => {
                          const res = await upsertProjectAction({
                            id: editingProject.id,
                            slug: editingProject.slug || "",
                            title: editingProject.title || "",
                            context: editingProject.context || "",
                            project_type: editingProject.project_type || "",
                            summary: editingProject.summary || "",
                            problem: editingProject.problem || "",
                            solution: editingProject.solution || "",
                            user_flow: editingProject.user_flow || [],
                            tech_stack: editingProject.tech_stack || [],
                            implementation_details:
                              editingProject.implementation_details || [],
                            outcome: editingProject.outcome || "",
                            repo_url: editingProject.repo_url || null,
                            live_url: editingProject.live_url || null,
                            cover_image_url:
                              editingProject.cover_image_url || null,
                            cursor_color:
                              editingProject.cursor_color || "#47BEAE",
                            sort_order: editingProject.sort_order ?? 1,
                            status: editingProject.status || "draft",
                            review_note: editingProject.review_note || null,
                          });
                          if (res.ok) setEditingProject(null);
                          return res;
                        })
                      }
                      className="bd-btn"
                    >
                      <span>{isPending ? "Saving..." : "Save Project"}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Project List */}
              <div className="space-y-3">
                {initialData.projects.map((project, idx) => (
                  <div
                    key={project.id}
                    className="bg-white border-2 border-brand-black p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span
                          className={`text-[11px] font-bold uppercase px-2 py-0.5 ${
                            project.status === "published"
                              ? "bg-emerald-100 text-emerald-900 border border-emerald-700"
                              : project.status === "archived"
                              ? "bg-gray-200 text-gray-800"
                              : "bg-brand-yellow text-brand-black border border-brand-black"
                          }`}
                        >
                          {project.status}
                        </span>
                        <span className="text-xs font-semibold text-brand-orange">
                          {project.context}
                        </span>
                      </div>
                      <h3 className="font-display-condensed text-2xl font-bold">
                        {project.title}
                      </h3>
                      {project.review_note && (
                        <p className="text-xs text-amber-800 mt-1">
                          Note: {project.review_note}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          swapOrder("projects", initialData.projects, idx, -1)
                        }
                        aria-label="Move project up"
                        className="p-2 border border-brand-black hover:bg-brand-tan"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          swapOrder("projects", initialData.projects, idx, 1)
                        }
                        aria-label="Move project down"
                        className="p-2 border border-brand-black hover:bg-brand-tan"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      {project.status === "published" && (
                        <Link
                          href={`/projects/${project.slug}`}
                          target="_blank"
                          className="px-3 py-1.5 text-xs font-bold uppercase border border-brand-black hover:bg-brand-tan"
                        >
                          Preview
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={() => setEditingProject(project)}
                        className="px-3 py-1.5 text-xs font-bold uppercase bg-brand-black text-brand-tan"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          confirmAndRun(
                            `Delete project "${project.title}"? This cannot be undone.`,
                            () => deleteProjectAction(project.id)
                          )
                        }
                        aria-label={`Delete ${project.title}`}
                        className="p-2 border border-red-700 text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 4. SKILLS MANAGER */}
          {activeTab === "skills" && (
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h1 className="font-display-condensed text-3xl font-extrabold">
                  SKILLS MANAGER
                </h1>
                <button
                  type="button"
                  onClick={() =>
                    setEditingSkill({
                      category: "",
                      items: [],
                      sort_order: initialData.skills.length + 1,
                      status: "published",
                    })
                  }
                  className="bd-btn text-sm"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Plus className="w-4 h-4" /> New Skill Group
                  </span>
                </button>
              </div>

              {editingSkill && (
                <div className="bg-white border-2 border-brand-black p-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      value={editingSkill.category || ""}
                      onChange={(e) =>
                        setEditingSkill({
                          ...editingSkill,
                          category: e.target.value,
                        })
                      }
                      placeholder="Category (e.g., Programming Languages)"
                      className="px-3 py-2 border-2 border-brand-black"
                    />
                    <select
                      value={editingSkill.status || "published"}
                      onChange={(e) =>
                        setEditingSkill({
                          ...editingSkill,
                          status: e.target.value as PublishStatus,
                        })
                      }
                      className="px-3 py-2 border-2 border-brand-black bg-white"
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>
                  <input
                    value={(editingSkill.items || []).join(", ")}
                    onChange={(e) =>
                      setEditingSkill({
                        ...editingSkill,
                        items: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    placeholder="Technologies (comma separated: Python, C, Java)"
                    className="w-full px-3 py-2 border-2 border-brand-black"
                  />
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        runAction(async () => {
                          const res = await upsertSkillAction({
                            id: editingSkill.id,
                            category: editingSkill.category || "",
                            items: editingSkill.items || [],
                            sort_order: editingSkill.sort_order ?? 1,
                            status: editingSkill.status || "published",
                          });
                          if (res.ok) setEditingSkill(null);
                          return res;
                        })
                      }
                      className="bd-btn text-sm"
                    >
                      Save Skill Group
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingSkill(null)}
                      className="text-xs underline"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                {initialData.skills.map((skill, idx) => (
                  <div
                    key={skill.id}
                    className="bg-white border-2 border-brand-black p-4 flex items-center justify-between gap-4"
                  >
                    <div>
                      <h3 className="font-display-condensed text-2xl font-bold">
                        {skill.category}
                      </h3>
                      <p className="text-sm text-brand-black/80">
                        {skill.items.join(" • ")}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          swapOrder("skills", initialData.skills, idx, -1)
                        }
                        className="p-2 border border-brand-black"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          swapOrder("skills", initialData.skills, idx, 1)
                        }
                        className="p-2 border border-brand-black"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingSkill(skill)}
                        className="px-3 py-1.5 text-xs font-bold uppercase bg-brand-black text-brand-tan"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          confirmAndRun(`Delete "${skill.category}"?`, () =>
                            deleteSkillAction(skill.id)
                          )
                        }
                        className="p-2 border border-red-700 text-red-700"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 5. EDUCATION MANAGER */}
          {activeTab === "education" && (
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h1 className="font-display-condensed text-3xl font-extrabold">
                  EDUCATION MANAGER
                </h1>
                <button
                  type="button"
                  onClick={() =>
                    setEditingEdu({
                      institution: "",
                      degree: "",
                      field: "",
                      period: "",
                      grade: "",
                      sort_order: initialData.education.length + 1,
                      status: "published",
                    })
                  }
                  className="bd-btn text-sm"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Plus className="w-4 h-4" /> Add Education
                  </span>
                </button>
              </div>

              {editingEdu && (
                <div className="bg-white border-2 border-brand-black p-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      value={editingEdu.institution || ""}
                      onChange={(e) =>
                        setEditingEdu({
                          ...editingEdu,
                          institution: e.target.value,
                        })
                      }
                      placeholder="Institution"
                      className="px-3 py-2 border-2 border-brand-black"
                    />
                    <input
                      value={editingEdu.degree || ""}
                      onChange={(e) =>
                        setEditingEdu({ ...editingEdu, degree: e.target.value })
                      }
                      placeholder="Degree / Certificate"
                      className="px-3 py-2 border-2 border-brand-black"
                    />
                    <input
                      value={editingEdu.field || ""}
                      onChange={(e) =>
                        setEditingEdu({ ...editingEdu, field: e.target.value })
                      }
                      placeholder="Field of Study (optional)"
                      className="px-3 py-2 border-2 border-brand-black"
                    />
                    <input
                      value={editingEdu.period || ""}
                      onChange={(e) =>
                        setEditingEdu({ ...editingEdu, period: e.target.value })
                      }
                      placeholder="Period (e.g., 2024–2028)"
                      className="px-3 py-2 border-2 border-brand-black"
                    />
                    <input
                      value={editingEdu.grade || ""}
                      onChange={(e) =>
                        setEditingEdu({ ...editingEdu, grade: e.target.value })
                      }
                      placeholder="Grade / CGPA (optional)"
                      className="px-3 py-2 border-2 border-brand-black"
                    />
                    <select
                      value={editingEdu.status || "published"}
                      onChange={(e) =>
                        setEditingEdu({
                          ...editingEdu,
                          status: e.target.value as PublishStatus,
                        })
                      }
                      className="px-3 py-2 border-2 border-brand-black bg-white"
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        runAction(async () => {
                          const res = await upsertEducationAction({
                            id: editingEdu.id,
                            institution: editingEdu.institution || "",
                            degree: editingEdu.degree || "",
                            field: editingEdu.field || null,
                            period: editingEdu.period || "",
                            grade: editingEdu.grade || null,
                            sort_order: editingEdu.sort_order ?? 1,
                            status: editingEdu.status || "published",
                          });
                          if (res.ok) setEditingEdu(null);
                          return res;
                        })
                      }
                      className="bd-btn text-sm"
                    >
                      Save Education
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingEdu(null)}
                      className="text-xs underline"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                {initialData.education.map((edu, idx) => (
                  <div
                    key={edu.id}
                    className="bg-white border-2 border-brand-black p-4 flex items-center justify-between gap-4"
                  >
                    <div>
                      <div className="text-xs font-bold text-brand-orange uppercase">
                        {edu.period} {edu.grade ? `• ${edu.grade}` : ""}
                      </div>
                      <h3 className="font-display-condensed text-2xl font-bold">
                        {edu.institution}
                      </h3>
                      <p className="text-sm text-brand-black/80">
                        {edu.degree}
                        {edu.field ? ` — ${edu.field}` : ""}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          swapOrder("education", initialData.education, idx, -1)
                        }
                        className="p-2 border border-brand-black"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          swapOrder("education", initialData.education, idx, 1)
                        }
                        className="p-2 border border-brand-black"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingEdu(edu)}
                        className="px-3 py-1.5 text-xs font-bold uppercase bg-brand-black text-brand-tan"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          confirmAndRun(`Delete "${edu.institution}"?`, () =>
                            deleteEducationAction(edu.id)
                          )
                        }
                        className="p-2 border border-red-700 text-red-700"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 6. HACKATHONS & LEADERSHIP MANAGER */}
          {activeTab === "hackathons" && (
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h1 className="font-display-condensed text-3xl font-extrabold">
                  HACKATHONS &amp; LEADERSHIP
                </h1>
                <button
                  type="button"
                  onClick={() =>
                    setEditingHack({
                      kind: "hackathon",
                      title: "",
                      role: "",
                      period: "",
                      description: "",
                      details: [],
                      media_url: null,
                      sort_order: initialData.hackathonsLeadership.length + 1,
                      status: "published",
                      review_note: null,
                    })
                  }
                  className="bd-btn text-sm"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Plus className="w-4 h-4" /> Add Entry
                  </span>
                </button>
              </div>

              {editingHack && (
                <div className="bg-white border-2 border-brand-black p-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <select
                      value={editingHack.kind || "hackathon"}
                      onChange={(e) =>
                        setEditingHack({
                          ...editingHack,
                          kind: e.target.value as "hackathon" | "leadership",
                        })
                      }
                      className="px-3 py-2 border-2 border-brand-black bg-white"
                    >
                      <option value="hackathon">Hackathon</option>
                      <option value="leadership">Leadership</option>
                    </select>
                    <input
                      value={editingHack.period || ""}
                      onChange={(e) =>
                        setEditingHack({ ...editingHack, period: e.target.value })
                      }
                      placeholder="Date / Period"
                      className="px-3 py-2 border-2 border-brand-black"
                    />
                    <input
                      value={editingHack.title || ""}
                      onChange={(e) =>
                        setEditingHack({ ...editingHack, title: e.target.value })
                      }
                      placeholder="Event / Role Title"
                      className="px-3 py-2 border-2 border-brand-black"
                    />
                    <input
                      value={editingHack.role || ""}
                      onChange={(e) =>
                        setEditingHack({ ...editingHack, role: e.target.value })
                      }
                      placeholder="Role"
                      className="px-3 py-2 border-2 border-brand-black"
                    />
                  </div>
                  <textarea
                    rows={3}
                    value={editingHack.description || ""}
                    onChange={(e) =>
                      setEditingHack({
                        ...editingHack,
                        description: e.target.value,
                      })
                    }
                    placeholder="Description"
                    className="w-full px-3 py-2 border-2 border-brand-black"
                  />
                  <textarea
                    rows={2}
                    value={(editingHack.details || []).join("\n")}
                    onChange={(e) =>
                      setEditingHack({
                        ...editingHack,
                        details: e.target.value
                          .split("\n")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    placeholder="Bullet details (one per line)"
                    className="w-full px-3 py-2 border-2 border-brand-black text-sm"
                  />
                  <div className="flex flex-wrap items-center gap-4">
                    <select
                      value={editingHack.status || "published"}
                      onChange={(e) =>
                        setEditingHack({
                          ...editingHack,
                          status: e.target.value as PublishStatus,
                        })
                      }
                      className="px-3 py-2 border-2 border-brand-black bg-white"
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                    <button
                      type="button"
                      onClick={() =>
                        runAction(async () => {
                          const res = await upsertHackathonLeadershipAction({
                            id: editingHack.id,
                            kind: editingHack.kind || "hackathon",
                            title: editingHack.title || "",
                            role: editingHack.role || null,
                            period: editingHack.period || "",
                            description: editingHack.description || "",
                            details: editingHack.details || [],
                            media_url: editingHack.media_url || null,
                            sort_order: editingHack.sort_order ?? 1,
                            status: editingHack.status || "published",
                            review_note: editingHack.review_note || null,
                          });
                          if (res.ok) setEditingHack(null);
                          return res;
                        })
                      }
                      className="bd-btn text-sm"
                    >
                      Save Entry
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingHack(null)}
                      className="text-xs underline"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                {initialData.hackathonsLeadership.map((item, idx) => (
                  <div
                    key={item.id}
                    className="bg-white border-2 border-brand-black p-4 flex items-center justify-between gap-4"
                  >
                    <div>
                      <div className="text-xs font-bold uppercase text-brand-orange">
                        {item.kind} • {item.period}
                      </div>
                      <h3 className="font-display-condensed text-2xl font-bold">
                        {item.title}
                      </h3>
                      <p className="text-sm text-brand-black/80">
                        {item.description}
                      </p>
                      {item.review_note && (
                        <p className="text-xs text-amber-800 mt-1">
                          Review note: {item.review_note}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          swapOrder(
                            "hackathons_leadership",
                            initialData.hackathonsLeadership,
                            idx,
                            -1
                          )
                        }
                        className="p-2 border border-brand-black"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          swapOrder(
                            "hackathons_leadership",
                            initialData.hackathonsLeadership,
                            idx,
                            1
                          )
                        }
                        className="p-2 border border-brand-black"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingHack(item)}
                        className="px-3 py-1.5 text-xs font-bold uppercase bg-brand-black text-brand-tan"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          confirmAndRun(`Delete "${item.title}"?`, () =>
                            deleteHackathonLeadershipAction(item.id)
                          )
                        }
                        className="p-2 border border-red-700 text-red-700"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 7. CERTIFICATE MANAGER */}
          {activeTab === "certificates" && (
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h1 className="font-display-condensed text-3xl font-extrabold">
                  CERTIFICATE MANAGER
                </h1>
                <button
                  type="button"
                  onClick={() =>
                    setEditingCert({
                      title: "",
                      issuer: "",
                      file_url: null,
                      file_type: null,
                      sort_order: initialData.certificates.length + 1,
                      status: "published",
                      review_note: null,
                    })
                  }
                  className="bd-btn text-sm"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Plus className="w-4 h-4" /> Add Certificate
                  </span>
                </button>
              </div>

              {editingCert && (
                <div className="bg-white border-2 border-brand-black p-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <input
                      value={editingCert.title || ""}
                      onChange={(e) =>
                        setEditingCert({ ...editingCert, title: e.target.value })
                      }
                      placeholder="Certificate Title"
                      className="px-3 py-2 border-2 border-brand-black"
                    />
                    <input
                      value={editingCert.issuer || ""}
                      onChange={(e) =>
                        setEditingCert({
                          ...editingCert,
                          issuer: e.target.value,
                        })
                      }
                      placeholder="Issuer"
                      className="px-3 py-2 border-2 border-brand-black"
                    />
                    <select
                      value={editingCert.status || "published"}
                      onChange={(e) =>
                        setEditingCert({
                          ...editingCert,
                          status: e.target.value as PublishStatus,
                        })
                      }
                      className="px-3 py-2 border-2 border-brand-black bg-white"
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>

                  <div className="p-4 bg-brand-tan border border-brand-black space-y-2">
                    <div className="text-xs font-bold uppercase">
                      Certificate File (Image or PDF for inline preview)
                    </div>
                    {editingCert.file_url && (
                      <div className="text-xs text-emerald-800 break-all">
                        Attached: {editingCert.file_url}
                      </div>
                    )}
                    <FileUploadControl
                      label="Upload Certificate Image / PDF"
                      accept="image/png,image/jpeg,image/webp,application/pdf"
                      category="certificate"
                      onUploaded={(res) =>
                        setEditingCert({
                          ...editingCert,
                          file_url: res.url,
                          file_type:
                            res.mime_type === "application/pdf"
                              ? "pdf"
                              : "image",
                        })
                      }
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        runAction(async () => {
                          const res = await upsertCertificateAction({
                            id: editingCert.id,
                            title: editingCert.title || "",
                            issuer: editingCert.issuer || "",
                            file_url: editingCert.file_url || null,
                            file_type: editingCert.file_type || null,
                            sort_order: editingCert.sort_order ?? 1,
                            status: editingCert.status || "published",
                            review_note: editingCert.review_note || null,
                          });
                          if (res.ok) setEditingCert(null);
                          return res;
                        })
                      }
                      className="bd-btn text-sm"
                    >
                      Save Certificate
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingCert(null)}
                      className="text-xs underline"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                {initialData.certificates.map((cert, idx) => (
                  <div
                    key={cert.id}
                    className="bg-white border-2 border-brand-black p-4 flex items-center justify-between gap-4"
                  >
                    <div>
                      <h3 className="font-display-condensed text-2xl font-bold">
                        {cert.title}
                      </h3>
                      <p className="text-xs uppercase tracking-wider text-brand-black/70">
                        Issuer: {cert.issuer} •{" "}
                        {cert.file_url ? "Preview file attached" : "Metadata only"}
                      </p>
                      {cert.review_note && (
                        <p className="text-xs text-amber-800 mt-1">
                          {cert.review_note}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          swapOrder(
                            "certificates",
                            initialData.certificates,
                            idx,
                            -1
                          )
                        }
                        className="p-2 border border-brand-black"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          swapOrder(
                            "certificates",
                            initialData.certificates,
                            idx,
                            1
                          )
                        }
                        className="p-2 border border-brand-black"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingCert(cert)}
                        className="px-3 py-1.5 text-xs font-bold uppercase bg-brand-black text-brand-tan"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          confirmAndRun(`Delete "${cert.title}"?`, () =>
                            deleteCertificateAction(cert.id)
                          )
                        }
                        className="p-2 border border-red-700 text-red-700"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 8. GOOGLE DRIVE LINK MANAGER */}
          {activeTab === "drive" && (
            <section className="bg-white border-2 border-brand-black p-6 space-y-4">
              <h1 className="font-display-condensed text-3xl font-extrabold">
                GOOGLE DRIVE CERTIFICATE LINK
              </h1>
              <p className="text-sm text-brand-black/75">
                Powers the public &ldquo;View All Certificates&rdquo; button and
                footer link.
              </p>
              <input
                type="url"
                value={settings.drive_folder_url}
                onChange={(e) =>
                  setSettings({ ...settings, drive_folder_url: e.target.value })
                }
                className="w-full px-3 py-2.5 border-2 border-brand-black"
              />
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() =>
                    runAction(() => updateSiteSettingsAction(settings))
                  }
                  className="bd-btn text-sm"
                >
                  Save Google Drive Link
                </button>
                <a
                  href={settings.drive_folder_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold uppercase underline"
                >
                  Test Drive Link &rarr;
                </a>
              </div>
            </section>
          )}

          {/* 9. RESUME MANAGER */}
          {activeTab === "resume" && (
            <section className="bg-white border-2 border-brand-black p-6 space-y-5">
              <h1 className="font-display-condensed text-3xl font-extrabold">
                RESUME PDF MANAGER
              </h1>
              <p className="text-sm text-brand-black/75">
                Upload a PDF resume (strictly validated as PDF, max 10 MB) and
                set the filename downloaded by visitors.
              </p>

              <div className="p-4 bg-brand-tan border border-brand-black space-y-1 text-sm">
                <div>
                  <strong>Current File:</strong>{" "}
                  {resumeDoc.file_url ? "Uploaded in Supabase Storage" : "Not uploaded in CMS (falls back to public/documents/resume.pdf if present)"}
                </div>
                <div>
                  <strong>Size:</strong> {formatBytes(resumeDoc.file_size_bytes)}
                </div>
                <div>
                  <strong>Public Download Endpoint:</strong>{" "}
                  <a href="/api/resume" className="underline text-brand-orange">
                    /api/resume
                  </a>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase mb-1">
                  Public Download Filename
                </label>
                <input
                  value={resumeDoc.download_filename}
                  onChange={(e) =>
                    setResumeDoc({
                      ...resumeDoc,
                      download_filename: e.target.value,
                    })
                  }
                  className="w-full max-w-md px-3 py-2 border-2 border-brand-black"
                />
              </div>

              <FileUploadControl
                label="Upload New Resume PDF"
                accept="application/pdf,.pdf"
                category="resume"
                onUploaded={(res) => {
                  const nextDoc = {
                    ...resumeDoc,
                    file_url: res.url,
                    storage_path: res.storage_path,
                    file_size_bytes: res.size_bytes,
                  };
                  setResumeDoc(nextDoc);
                  runAction(() => updateResumeDocumentAction(nextDoc));
                }}
              />

              <button
                type="button"
                disabled={isPending}
                onClick={() =>
                  runAction(() => updateResumeDocumentAction(resumeDoc))
                }
                className="bd-btn text-sm"
              >
                Save Download Filename
              </button>
            </section>
          )}

          {/* 10. CONTACT MANAGER */}
          {activeTab === "contact" && (
            <section className="bg-white border-2 border-brand-black p-6 space-y-4">
              <h1 className="font-display-condensed text-3xl font-extrabold">
                CONTACT &amp; SOCIAL LINKS
              </h1>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase mb-1">
                    Email (mailto:)
                  </label>
                  <input
                    type="email"
                    value={settings.contact_email}
                    onChange={(e) =>
                      setSettings({ ...settings, contact_email: e.target.value })
                    }
                    className="w-full px-3 py-2 border-2 border-brand-black"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase mb-1">
                    Phone (tel:)
                  </label>
                  <input
                    value={settings.contact_phone}
                    onChange={(e) =>
                      setSettings({ ...settings, contact_phone: e.target.value })
                    }
                    className="w-full px-3 py-2 border-2 border-brand-black"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase mb-1">
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    value={settings.github_url}
                    onChange={(e) =>
                      setSettings({ ...settings, github_url: e.target.value })
                    }
                    className="w-full px-3 py-2 border-2 border-brand-black"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase mb-1">
                    LinkedIn URL
                  </label>
                  <input
                    type="url"
                    value={settings.linkedin_url}
                    onChange={(e) =>
                      setSettings({ ...settings, linkedin_url: e.target.value })
                    }
                    className="w-full px-3 py-2 border-2 border-brand-black"
                  />
                </div>
              </div>
              <button
                type="button"
                disabled={isPending}
                onClick={() =>
                  runAction(() => updateSiteSettingsAction(settings))
                }
                className="bd-btn text-sm"
              >
                Save Contact Links
              </button>
            </section>
          )}

          {/* 11. GALLERY / MEDIA MANAGER */}
          {activeTab === "media" && (
            <section className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="font-display-condensed text-3xl font-extrabold">
                  MEDIA GALLERY MANAGER
                </h1>
                <FileUploadControl
                  label="Upload Image Asset"
                  accept="image/png,image/jpeg,image/webp"
                  category="other"
                  onUploaded={() => router.refresh()}
                />
              </div>

              {initialData.mediaAssets.length === 0 ? (
                <div className="bg-white border-2 border-brand-black p-6 text-sm text-brand-black/75">
                  No uploaded media assets yet. Upload project screenshots,
                  profile photos, or certificate images here or inside their
                  respective tabs.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {initialData.mediaAssets.map((asset) => (
                    <div
                      key={asset.id}
                      className="bg-white border-2 border-brand-black p-3 flex flex-col justify-between gap-3"
                    >
                      {asset.mime_type.startsWith("image/") ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={asset.url}
                          alt={asset.title}
                          className="w-full h-40 object-cover border border-brand-black/20"
                        />
                      ) : (
                        <div className="w-full h-40 bg-brand-tan flex items-center justify-center text-xs font-bold uppercase">
                          PDF Document
                        </div>
                      )}
                      <div>
                        <div className="text-sm font-semibold truncate">
                          {asset.title}
                        </div>
                        <div className="text-xs text-brand-black/65">
                          {asset.category} • {formatBytes(asset.size_bytes)}
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <a
                          href={asset.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs underline"
                        >
                          Open URL
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            confirmAndRun(`Delete "${asset.title}"?`, () =>
                              deleteMediaAssetAction(
                                asset.id,
                                asset.bucket,
                                asset.storage_path
                              )
                            )
                          }
                          className="text-xs text-red-700 underline"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* 12. SITE SETTINGS */}
          {activeTab === "settings" && (
            <section className="bg-white border-2 border-brand-black p-6 space-y-5">
              <h1 className="font-display-condensed text-3xl font-extrabold">
                SITE SETTINGS &amp; SEO
              </h1>

              <div>
                <label className="block text-xs font-bold uppercase mb-1">
                  SEO Page Title
                </label>
                <input
                  value={settings.seo_title}
                  onChange={(e) =>
                    setSettings({ ...settings, seo_title: e.target.value })
                  }
                  className="w-full px-3 py-2 border-2 border-brand-black"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase mb-1">
                  SEO Meta Description
                </label>
                <textarea
                  rows={2}
                  value={settings.seo_description}
                  onChange={(e) =>
                    setSettings({ ...settings, seo_description: e.target.value })
                  }
                  className="w-full px-3 py-2 border-2 border-brand-black"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase mb-1">
                  Footer Tagline
                </label>
                <input
                  value={settings.footer_tagline}
                  onChange={(e) =>
                    setSettings({ ...settings, footer_tagline: e.target.value })
                  }
                  className="w-full px-3 py-2 border-2 border-brand-black"
                />
              </div>

              <div className="p-4 bg-brand-tan border border-brand-black space-y-2">
                <div className="text-xs font-bold uppercase">
                  Open Graph / Social Preview Image
                </div>
                {settings.og_image_url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={settings.og_image_url}
                    alt="Social preview"
                    className="h-24 w-auto object-cover border border-brand-black"
                  />
                )}
                <FileUploadControl
                  label="Upload OG Social Preview Image"
                  accept="image/png,image/jpeg,image/webp"
                  category="og"
                  onUploaded={(res) =>
                    setSettings({ ...settings, og_image_url: res.url })
                  }
                />
              </div>

              <div>
                <div className="text-xs font-bold uppercase mb-2">
                  Navigation Labels
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {Object.entries(settings.nav_labels).map(([key, val]) => (
                    <div key={key}>
                      <label className="block text-[11px] uppercase text-brand-black/65 mb-0.5">
                        {key}
                      </label>
                      <input
                        value={val}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            nav_labels: {
                              ...settings.nav_labels,
                              [key]: e.target.value,
                            },
                          })
                        }
                        className="w-full px-2.5 py-1.5 border border-brand-black text-sm"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                disabled={isPending}
                onClick={() =>
                  runAction(() => updateSiteSettingsAction(settings))
                }
                className="bd-btn text-sm"
              >
                Save Site Settings
              </button>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
