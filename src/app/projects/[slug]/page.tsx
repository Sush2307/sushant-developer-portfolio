import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Github, Mail } from "lucide-react";
import { getPublishedProjectBySlug } from "@/lib/portfolio-data";
import {
  HeartIcon,
  ProjectVisualFallback,
} from "@/components/portfolio/Illustrations";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { project } = await getPublishedProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { project, siteSettings } = await getPublishedProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-brand-tan text-brand-black">
      {/* Top Bar */}
      <header className="bg-brand-black text-brand-tan border-b-2 border-brand-orange">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-tan hover:text-brand-orange transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Portfolio
          </Link>

          <div className="flex items-center gap-3">
            <HeartIcon className="w-5 h-5" color="#DE6D3E" />
            <span className="font-display-condensed text-xl font-bold tracking-wider">
              SUSHANT NIRATE
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10 sm:py-14 space-y-10">
        {/* Case Study Hero */}
        <section className="bg-brand-yellow border-2 border-brand-black p-6 sm:p-10 shadow-[8px_8px_0px_#1C1C1C]">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3 py-1 bg-brand-black text-brand-tan text-xs font-bold uppercase tracking-widest">
              {project.context}
            </span>
            <span className="px-3 py-1 bg-brand-tan text-brand-black border border-brand-black text-xs font-semibold uppercase tracking-wider">
              {project.project_type}
            </span>
          </div>

          <h1 className="font-display-condensed text-5xl sm:text-7xl font-extrabold text-brand-black mb-4">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-brand-black/90 max-w-3xl leading-relaxed mb-6">
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-3">
            {project.repo_url && (
              <a
                href={project.repo_url}
                target="_blank"
                rel="noopener noreferrer"
                className="bd-btn"
              >
                <span className="inline-flex items-center gap-2">
                  <Github className="w-4 h-4" aria-hidden="true" />
                  Repository
                </span>
                <span className="bd-heart">
                  <HeartIcon className="w-4 h-4" color="#DE6D3E" />
                </span>
              </a>
            )}
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="bd-btn bd-btn--tan"
              >
                <span className="inline-flex items-center gap-2">
                  Live Demo
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="bd-heart">
                  <HeartIcon className="w-4 h-4" color="#DE6D3E" />
                </span>
              </a>
            )}
          </div>
        </section>

        {/* Visual / Media */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white border-2 border-brand-black p-6">
              <span className="font-script-label text-3xl text-brand-orange block mb-1">
                Problem &amp; Context
              </span>
              <h2 className="font-display-condensed text-3xl font-extrabold mb-3">
                WHAT THIS SOLVES
              </h2>
              <p className="text-base text-brand-black/85 leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="bg-white border-2 border-brand-black p-6">
              <span className="font-script-label text-3xl text-brand-orange block mb-1">
                Solution Overview
              </span>
              <h2 className="font-display-condensed text-3xl font-extrabold mb-3">
                HOW IT WORKS
              </h2>
              <p className="text-base text-brand-black/85 leading-relaxed mb-5">
                {project.solution}
              </p>

              <h3 className="font-display-condensed text-2xl font-bold mb-3">
                KEY IMPLEMENTATION DETAILS
              </h3>
              <ul className="space-y-2 list-disc pl-5 text-sm sm:text-base text-brand-black/85">
                {project.implementation_details.map((detail, idx) => (
                  <li key={idx}>{detail}</li>
                ))}
              </ul>
            </div>

            <div className="bg-brand-black text-brand-tan border-2 border-brand-black p-6">
              <span className="font-script-label text-3xl text-brand-yellow block mb-1">
                Verified Outcome
              </span>
              <p className="text-base text-brand-tan/90 leading-relaxed">
                {project.outcome}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            {/* Cover / Media Gallery */}
            <div className="border-2 border-brand-black bg-white p-4">
              {project.cover_image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={project.cover_image_url}
                  alt={`${project.title} screenshot`}
                  className="w-full h-auto object-cover border border-brand-black/20"
                />
              ) : (
                <ProjectVisualFallback project={project} />
              )}
            </div>

            {project.media && project.media.length > 0 && (
              <div className="space-y-4">
                {project.media.map((item) => (
                  <figure
                    key={item.id}
                    className="border-2 border-brand-black bg-white p-3"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.url}
                      alt={item.alt_text}
                      className="w-full h-auto object-cover"
                    />
                    {item.caption && (
                      <figcaption className="text-xs text-brand-black/75 mt-2">
                        {item.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            )}

            {/* User Flow */}
            {project.user_flow.length > 0 && (
              <div className="bg-brand-orange border-2 border-brand-black p-6">
                <h2 className="font-display-condensed text-3xl font-extrabold mb-4">
                  USER FLOW
                </h2>
                <ol className="space-y-3">
                  {project.user_flow.map((step, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 bg-brand-tan p-3 border border-brand-black"
                    >
                      <span className="font-display-condensed text-lg font-bold bg-brand-black text-brand-tan px-2 py-0.5 shrink-0">
                        0{index + 1}
                      </span>
                      <span className="text-sm text-brand-black leading-snug">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Tech Stack */}
            <div className="bg-white border-2 border-brand-black p-6">
              <h2 className="font-display-condensed text-2xl font-extrabold mb-3">
                TECHNOLOGY STACK
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.tech_stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-brand-black text-brand-tan text-xs sm:text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="border-t-2 border-brand-black/20 pt-8 flex flex-wrap items-center justify-between gap-4">
          <Link href="/#projects" className="bd-btn">
            <span>All Featured Projects</span>
            <span className="bd-heart">
              <HeartIcon className="w-4 h-4" color="#DE6D3E" />
            </span>
          </Link>
          <a
            href={`mailto:${siteSettings.contact_email}`}
            className="bd-btn bd-btn--orange"
          >
            <span className="inline-flex items-center gap-2">
              <Mail className="w-4 h-4" aria-hidden="true" />
              Discuss This Project
            </span>
            <span className="bd-heart">
              <HeartIcon className="w-4 h-4" color="#1C1C1C" />
            </span>
          </a>
        </section>
      </main>
    </div>
  );
}
