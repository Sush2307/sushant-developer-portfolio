"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Menu,
  Phone,
  X,
} from "lucide-react";
import type { PortfolioSnapshot } from "@/types/portfolio";
import { formatPhoneHref } from "@/lib/validation";
import {
  CompassOwlIllustration,
  FooterOvalBadge,
  HeartIcon,
  HeroCrestIllustration,
  ProjectVisualFallback,
  ScallopedPanel,
  TimelineBotIllustration,
  WingedSparkIllustration,
} from "./Illustrations";
import { CertificateGallery } from "./CertificateGallery";

gsap.registerPlugin(ScrollTrigger);

const CAPABILITIES = [
  {
    title: "Python & Application Development",
    detail:
      "Desktop and backend utilities built with Python, PyQt5, local SQLite storage, and clean modular tooling.",
  },
  {
    title: "Web Development",
    detail:
      "Responsive interfaces and RESTful backends using HTML5, React.js, Node.js, Tailwind CSS, and Django REST.",
  },
  {
    title: "Database-Backed Applications",
    detail:
      "Structured schemas and reliable data validation across MySQL, SQLite, and MongoDB.",
  },
  {
    title: "AI & Machine Learning",
    detail:
      "Applied machine learning and deep learning workflows, including scikit-learn focus insights and workflow agents.",
  },
  {
    title: "Document-Processing & Workflows",
    detail:
      "OCR extraction, SHA-256 document integrity verification, and practical workflow-oriented software.",
  },
];

const APPROACH_STEPS = [
  {
    number: "01",
    title: "Understand the problem and users",
    detail:
      "Start with what is actually slowing people down or breaking in the current workflow before picking tools.",
  },
  {
    number: "02",
    title: "Break the problem into practical steps",
    detail:
      "Separate data input, validation, persistence, and interface pieces so each part stays testable and clear.",
  },
  {
    number: "03",
    title: "Build and test a working solution",
    detail:
      "Ship a focused, end-to-end prototype early and verify core paths under realistic constraints.",
  },
  {
    number: "04",
    title: "Improve based on feedback and results",
    detail:
      "Refine edge cases, usability, and reliability from real testing and teammate or mentor feedback.",
  },
];

export function PortfolioExperience({
  snapshot,
}: {
  snapshot: PortfolioSnapshot;
}) {
  const {
    profile,
    projects,
    skills,
    education,
    hackathonsLeadership,
    certificates,
    resumeDocument,
    siteSettings,
  } = snapshot;

  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredProjectColor, setHoveredProjectColor] = useState<string | null>(
    null
  );

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const navItems = useMemo(
    () => [
      { id: "welcome", label: siteSettings.nav_labels.welcome || "Sushant" },
      {
        id: "what-i-build",
        label: siteSettings.nav_labels.capabilities || "What I Build",
      },
      { id: "process", label: siteSettings.nav_labels.approach || "Approach" },
      {
        id: "education",
        label: siteSettings.nav_labels.education || "Education",
      },
      { id: "projects", label: siteSettings.nav_labels.projects || "Projects" },
      {
        id: "hackathons",
        label: siteSettings.nav_labels.hackathons || "Hackathons",
      },
      {
        id: "skills-certificates",
        label: `${siteSettings.nav_labels.skills || "Skills"} & ${
          siteSettings.nav_labels.certificates || "Certificates"
        }`,
      },
      { id: "contact", label: siteSettings.nav_labels.contact || "Connect" },
    ],
    [siteSettings.nav_labels]
  );

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) {
      scrollTriggerRef.current = null;
      return;
    }

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 62);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          pin: true,
          scrub: 0.75,
          start: "top top",
          end: () => `+=${getScrollAmount()}`,
          invalidateOnRefresh: true,
          onRefresh: (self) => {
            scrollTriggerRef.current = self;
          },
        },
      });

      scrollTriggerRef.current = tween.scrollTrigger ?? null;

      return () => {
        scrollTriggerRef.current = null;
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, [profile.beyond_tech_published, projects.length]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const navigateToSection = (sectionId: string) => {
    setMenuOpen(false);

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const target = document.getElementById(sectionId);
        if (!target) return;

        const st = scrollTriggerRef.current;
        const track = trackRef.current;
        const isDesktop = window.innerWidth >= 1024;
        const reducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

        if (isDesktop && st && track && !reducedMotion) {
          const maxX = Math.max(1, track.scrollWidth - window.innerWidth + 62);
          const targetLeft = Math.min(target.offsetLeft, maxX);
          const targetScrollY =
            st.start + (targetLeft / maxX) * (st.end - st.start);
          window.scrollTo({
            top: targetScrollY,
            behavior: "smooth",
          });
          return;
        }

        const headerOffset = isDesktop ? 0 : 48;
        const targetTop = Math.max(
          0,
          target.getBoundingClientRect().top + window.scrollY - headerOffset
        );
        window.scrollTo({
          top: targetTop,
          behavior: reducedMotion ? "auto" : "smooth",
        });
      });
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-brand-tan text-brand-black selection:bg-brand-orange selection:text-brand-tan">
      {/* Skip to main content */}
      <a
        href="#welcome"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-20 focus:z-[60] focus:bg-brand-black focus:text-brand-tan focus:px-4 focus:py-2 focus:text-sm"
      >
        Skip to portfolio content
      </a>

      {/* Desktop Fixed Left Sidebar Rail (62px) & Mobile Fixed Top Bar (48px) */}
      <aside
        aria-label="Primary site navigation bar"
        className="fixed top-0 left-0 z-40 w-full h-12 lg:w-[62px] lg:h-screen bg-brand-black text-brand-tan flex lg:flex-col items-center justify-between px-4 lg:px-0 lg:py-5 border-b lg:border-b-0 lg:border-r border-brand-tan/10"
      >
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          className="inline-flex items-center justify-center p-1.5 hover:scale-110 transition-transform"
        >
          <HeartIcon className="w-6 h-6" color="#DE6D3E" />
        </button>

        {/* Mobile Brand Label */}
        <button
          type="button"
          onClick={() => navigateToSection("welcome")}
          className="lg:hidden font-display-condensed text-lg tracking-wider text-brand-tan font-bold"
        >
          {profile.name}
        </button>

        {/* Desktop Rotated Vertical Rail Link */}
        <a
          href="/api/resume"
          download={resumeDocument.download_filename}
          className="hidden lg:inline-flex items-center gap-2 bd-vertical-text font-display-condensed text-sm tracking-[0.18em] text-brand-orange hover:text-brand-tan underline underline-offset-4 transition-colors py-2"
        >
          Download Resume PDF
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="inline-flex items-center justify-center p-1.5 text-brand-orange hover:text-brand-tan transition-colors"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </aside>

      {/* Slide-Over Navigation Drawer isolated in its own host container (safe alongside GSAP pin-spacer) */}
      <div className="drawer-host">
        {menuOpen && (
          <div
            className="fixed inset-0 z-30 bg-black/55 backdrop-blur-[2px]"
            onClick={() => setMenuOpen(false)}
          >
            <nav
              aria-label="Section menu"
              onClick={(e) => e.stopPropagation()}
              className="fixed top-12 lg:top-0 left-0 lg:left-[62px] bottom-0 w-full lg:w-[680px] bg-brand-black text-brand-tan p-6 sm:p-10 lg:p-14 flex flex-col justify-between overflow-y-auto border-r-2 border-brand-orange/40"
            >
              <div className="space-y-2 sm:space-y-3 mt-2">
                <p className="text-xs uppercase tracking-[0.25em] text-brand-orange font-semibold mb-4">
                  Navigate Portfolio
                </p>
                {navItems.map((item, idx) => (
                  <div key={item.id} className="overflow-hidden">
                    <button
                      type="button"
                      onClick={() => navigateToSection(item.id)}
                      className="bd-nav-link group text-left font-display-condensed text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-brand-tan hover:text-brand-orange transition-colors py-1"
                    >
                      <span className="text-brand-orange/70 text-xl sm:text-2xl mr-3">
                        0{idx + 1}
                      </span>
                      <span className="relative z-10">{item.label}</span>
                      <span className="bd-nav-highlight" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="pt-8 mt-8 border-t border-brand-tan/15 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="/api/resume"
                      download={resumeDocument.download_filename}
                      className="bd-btn bd-btn--orange text-sm"
                    >
                      <span>Download Resume</span>
                      <Download className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <Link
                      href="/admin"
                      className="inline-flex items-center px-4 py-2.5 text-xs uppercase tracking-widest border border-brand-tan/30 text-brand-tan/80 hover:border-brand-orange hover:text-brand-orange transition-colors"
                    >
                      Owner CMS
                    </Link>
                  </div>
                  <p className="text-xs text-brand-tan/60">
                    &copy; {currentYear} {profile.name}
                  </p>
                </div>

                <TimelineBotIllustration className="w-24 h-24 hidden sm:block shrink-0" />
              </div>
            </nav>
          </div>
        )}
      </div>

      {/* Main Portfolio Track isolated inside dedicated pin host for React 19 + GSAP compatibility */}
      <div className="gsap-pin-host">
        <main
          ref={wrapperRef}
          className="pt-12 lg:pt-0 lg:pl-[62px] w-full overflow-x-clip lg:overflow-hidden"
        >
          <div ref={trackRef} className="portfolio-track relative">
            {/* 1. WELCOME / HERO SECTION (Cream #F9F3E8) */}
            <section
              id="welcome"
              data-panel-id="welcome"
              className="portfolio-panel relative z-20 w-full lg:w-[680px] bg-brand-tan text-brand-black px-6 py-10 sm:px-10 lg:px-12 lg:py-12 flex flex-col justify-between flex-shrink-0"
            >
            <div>
              {/* Top Wordmark + Original Crest */}
              <div className="flex items-center gap-4 mb-6 sm:mb-8">
                <div className="leading-[0.88]">
                  <div className="font-display-condensed text-3xl sm:text-4xl font-extrabold text-brand-orange">
                    SUSHANT
                  </div>
                  <div className="font-display-condensed text-3xl sm:text-4xl font-extrabold text-brand-orange">
                    NIRATE
                  </div>
                  <div className="font-display-condensed text-sm tracking-[0.2em] text-brand-black mt-1 font-bold">
                    PORTFOLIO
                  </div>
                </div>
                <HeroCrestIllustration className="w-20 h-20 sm:w-24 sm:h-24 shrink-0" />
              </div>

              {/* Hero H1 */}
              <p className="font-accent text-xs sm:text-sm uppercase tracking-[0.18em] font-bold text-brand-orange mb-3">
                {profile.headline}
              </p>

              <h1 className="font-display-condensed text-5xl sm:text-6xl lg:text-[64px] font-extrabold text-brand-black mb-5">
                PRACTICAL SOFTWARE, WEB SYSTEMS &amp; APPLIED AI.
              </h1>

              <p className="text-base sm:text-lg text-brand-black/85 leading-relaxed max-w-lg mb-6">
                {profile.hero_intro}
              </p>

              {/* Primary + Resume CTAs */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <button
                  type="button"
                  onClick={() => navigateToSection("projects")}
                  className="bd-btn"
                >
                  <span>Explore My Work</span>
                  <span className="bd-heart">
                    <HeartIcon className="w-4 h-4" color="#DE6D3E" />
                  </span>
                </button>

                <a
                  href="/api/resume"
                  download={resumeDocument.download_filename}
                  className="inline-flex items-center gap-2 px-4 py-3 border-2 border-brand-black text-brand-black font-medium text-sm hover:bg-brand-black hover:text-brand-tan transition-colors"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  Download Resume
                </a>
              </div>
            </div>

            {/* Overlapping Two-Tone CTA Card (Straddles into Section 2 on Desktop) */}
            <div className="relative z-20 lg:w-[440px] lg:ml-auto lg:-mr-28 shadow-lg">
              <div className="bg-brand-orange text-brand-black p-5 sm:p-6">
                <p className="text-sm sm:text-base font-medium leading-relaxed">
                  {profile.cta_card_blurb}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigateToSection("contact")}
                className="bd-btn w-full justify-between px-5 sm:px-6 py-4 text-left"
              >
                <div>
                  <span className="block text-brand-orange font-semibold text-sm">
                    Open to internships &amp; collaborations.
                  </span>
                  <span className="block text-brand-tan text-base font-medium">
                    Let&apos;s Connect
                  </span>
                </div>
                <span className="bd-heart">
                  <HeartIcon className="w-5 h-5" color="#DE6D3E" />
                </span>
              </button>
            </div>
          </section>

          {/* 2. EDITORIAL COVER PHOTO PANEL (Matches Big Dirty's Cover Photo overlapped by Hero CTA) */}
          <section
            id="cover"
            aria-label="Sushant Nirate campus portrait"
            className="portfolio-panel flex w-full h-[460px] sm:h-[540px] lg:h-screen lg:w-[520px] bg-brand-black text-brand-tan relative z-10 flex-shrink-0 overflow-hidden border-t-2 lg:border-t-0 lg:border-r border-brand-tan/15"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile.profile_image_url || "/images/sushant-campus.jpg"}
              alt={`${profile.name} at Vidyalankar Institute of Technology`}
              className="w-full h-full object-cover object-[center_20%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/55 to-transparent"
            />
            <div className="absolute top-4 right-4 lg:top-6 lg:right-6 z-10 flex items-center gap-2 bg-brand-black/85 border border-brand-tan/25 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-brand-tan">
              <span className="text-brand-yellow font-semibold">
                {profile.location}
              </span>
              <span aria-hidden="true" className="text-brand-tan/40">
                •
              </span>
              <span>B.Tech IT</span>
            </div>
          </section>

          {/* 3. WHAT I BUILD (Burnt Orange #DE6D3E) */}
          <ScallopedPanel
            id="what-i-build"
            label="What I build"
            bgColor="#DE6D3E"
            borderColor="#F9F3E8"
            textColor="#1C1C1C"
            desktopWidthClass="lg:w-[880px]"
          >
            <div className="max-w-2xl">
              <h2 className="font-display-condensed text-4xl sm:text-5xl font-extrabold text-brand-black mb-4">
                FROM FULL-STACK PLATFORMS TO LOCAL-FIRST PYTHON &amp; AI TOOLS.
              </h2>

              <p className="text-base sm:text-lg text-brand-black/90 leading-relaxed mb-6">
                My work sits at the intersection of clean software engineering
                and applied machine learning—building systems that verify data,
                automate workflows, and stay dependable for real users.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-7">
                {CAPABILITIES.map((cap, idx) => (
                  <div
                    key={cap.title}
                    className={`p-3.5 bg-brand-tan/95 border-2 border-brand-black ${
                      idx === CAPABILITIES.length - 1 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <h3 className="font-display-condensed text-xl font-bold text-brand-black mb-1">
                      {cap.title}
                    </h3>
                    <p className="text-sm text-brand-black/80 leading-snug">
                      {cap.detail}
                    </p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => navigateToSection("how-i-build")}
                className="bd-btn"
              >
                <span>See How I Approach Problems</span>
                <span className="bd-heart">
                  <HeartIcon className="w-4 h-4" color="#DE6D3E" />
                </span>
              </button>
            </div>
          </ScallopedPanel>

          {/* 4. HOW I APPROACH PROBLEMS — INTRO (Cream #F9F3E8, seamless join into #process) */}
          <ScallopedPanel
            id="how-i-build"
            label="How I approach it"
            bgColor="#F9F3E8"
            borderColor="#DE6D3E"
            textColor="#1C1C1C"
            noRight
            desktopWidthClass="lg:w-[960px]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <h2 className="font-display-condensed text-4xl sm:text-5xl font-extrabold text-brand-black">
                  FIRST THINGS FIRST: CLARITY BEFORE CODE.
                </h2>
                <div>
                  <h3 className="font-display-condensed text-2xl font-bold text-brand-orange mb-1">
                    Practical over flashy
                  </h3>
                  <p className="text-base text-brand-black/85 leading-relaxed">
                    Whether building a document-verification backend for a
                    hackathon or a local-first desktop app, I start by mapping
                    how someone actually uses the tool and where things fail.
                  </p>
                </div>
                <div>
                  <h3 className="font-display-condensed text-2xl font-bold text-brand-orange mb-1">
                    Test early, refine often
                  </h3>
                  <p className="text-base text-brand-black/85 leading-relaxed">
                    I break solutions into modular, verifiable steps—validating
                    APIs, databases, and models individually before iterating on
                    real results and feedback.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigateToSection("process")}
                  className="bd-btn"
                >
                  <span>Walk Through My 4-Step Flow</span>
                  <span className="bd-heart">
                    <HeartIcon className="w-4 h-4" color="#DE6D3E" />
                  </span>
                </button>
              </div>

              <div className="lg:col-span-5 flex justify-center">
                <CompassOwlIllustration className="w-48 h-48 sm:w-56 sm:h-56" />
              </div>
            </div>
          </ScallopedPanel>

          {/* 5. 4-STEP WORKING APPROACH TIMELINE (Charcoal #1C1C1C, seamless join from #how-i-build) */}
          <ScallopedPanel
            id="process"
            label="My workflow"
            bgColor="#1C1C1C"
            borderColor="#F9F3E8"
            labelTextColor="#DFAC45"
            textColor="#F9F3E8"
            noLeft
            desktopWidthClass="lg:w-[1680px]"
          >
            <div className="flex flex-col justify-between gap-8">
              <div>
                <h2 className="font-display-condensed text-4xl sm:text-5xl font-extrabold text-brand-tan mb-8">
                  HOW EVERY PROJECT MOVES FROM IDEA TO WORKING BUILD.
                </h2>

                {/* Horizontal Timeline on Desktop / Vertical Numbered Ovals on Mobile */}
                <div className="relative grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6 lg:pt-8 lg:border-t-2 lg:border-brand-tan/35">
                  {APPROACH_STEPS.map((step) => (
                    <div key={step.number} className="relative">
                      {/* Desktop Timeline Dot */}
                      <span
                        aria-hidden="true"
                        className="hidden lg:block absolute -top-[41px] left-0 w-4 h-4 rounded-full bg-brand-orange border-2 border-brand-tan"
                      />
                      {/* Mobile Number Oval Badge */}
                      <div className="inline-flex lg:mb-3 mb-2 items-center justify-center px-3.5 py-1 rounded-full border border-brand-orange text-brand-orange font-display-condensed text-lg font-bold">
                        {step.number}
                      </div>
                      <h3 className="font-display-condensed text-2xl sm:text-3xl font-bold text-brand-tan mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm sm:text-base text-brand-tan/80 leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-brand-tan/15">
                <div className="flex items-center gap-4">
                  <TimelineBotIllustration className="w-20 h-20 shrink-0 hidden sm:block" />
                  <p className="font-script-label text-2xl sm:text-3xl text-brand-yellow">
                    Want to see this approach in code?
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigateToSection("projects")}
                  className="bd-btn bd-btn--tan shrink-0"
                >
                  <span>Explore Featured Projects</span>
                  <span className="bd-heart">
                    <HeartIcon className="w-4 h-4" color="#DE6D3E" />
                  </span>
                </button>
              </div>
            </div>
          </ScallopedPanel>

          {/* 6. EDUCATION (Burnt Orange #DE6D3E) */}
          <ScallopedPanel
            id="education"
            label="Education"
            bgColor="#DE6D3E"
            borderColor="#F9F3E8"
            textColor="#1C1C1C"
            desktopWidthClass="lg:w-[1040px]"
          >
            <div>
              <h2 className="font-display-condensed text-4xl sm:text-5xl font-extrabold text-brand-black mb-6">
                ACADEMIC FOUNDATION.
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {education.map((edu, idx) => (
                  <article
                    key={edu.id}
                    className={`p-5 border-2 border-brand-black flex flex-col justify-between ${
                      idx === 0
                        ? "bg-brand-black text-brand-tan md:col-span-3 lg:col-span-1"
                        : "bg-brand-tan text-brand-black"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className={`text-xs font-bold uppercase tracking-widest px-2.5 py-1 ${
                            idx === 0
                              ? "bg-brand-orange text-brand-black"
                              : "bg-brand-black text-brand-tan"
                          }`}
                        >
                          {edu.period}
                        </span>
                        {edu.grade && (
                          <span className="font-display-condensed text-xl font-bold text-brand-yellow">
                            {edu.grade}
                          </span>
                        )}
                      </div>
                      <h3 className="font-display-condensed text-2xl font-extrabold leading-tight mb-2">
                        {edu.institution}
                      </h3>
                      <p
                        className={`text-sm font-semibold ${
                          idx === 0 ? "text-brand-tan/90" : "text-brand-black/85"
                        }`}
                      >
                        {edu.degree}
                      </p>
                      {edu.field && (
                        <p
                          className={`text-sm mt-1 ${
                            idx === 0
                              ? "text-brand-tan/75"
                              : "text-brand-black/75"
                          }`}
                        >
                          {edu.field}
                        </p>
                      )}
                    </div>
                  </article>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-brand-black/25">
                <span className="font-script-label text-2xl sm:text-3xl text-brand-tan">
                  Consistent academic rigor alongside hands-on builds.
                </span>
                <button
                  type="button"
                  onClick={() => navigateToSection("projects")}
                  className="bd-btn"
                >
                  <span>View Case Studies</span>
                  <span className="bd-heart">
                    <HeartIcon className="w-4 h-4" color="#DE6D3E" />
                  </span>
                </button>
              </div>
            </div>
          </ScallopedPanel>

          {/* 7. FEATURED PROJECTS (Mustard Yellow #DFAC45) */}
          <ScallopedPanel
            id="projects"
            label="Featured projects"
            bgColor="#DFAC45"
            borderColor="#1C1C1C"
            labelTextColor="#1C1C1C"
            textColor="#1C1C1C"
            desktopWidthClass="lg:w-auto lg:min-w-[1320px]"
          >
            <div>
              <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                <div>
                  <h2 className="font-display-condensed text-4xl sm:text-5xl font-extrabold text-brand-black">
                    CASE STUDIES BUILT FROM REAL CONSTRAINTS.
                  </h2>
                </div>
                {hoveredProjectColor && (
                  <span
                    className="hidden lg:inline-flex items-center gap-2 px-3 py-1 text-xs font-bold uppercase tracking-widest bg-brand-black text-brand-tan"
                    style={{ borderLeft: `4px solid ${hoveredProjectColor}` }}
                  >
                    Case Study Ready
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:flex-row lg:flex-nowrap gap-6">
                {projects.map((project) => (
                  <article
                    key={project.id}
                    onMouseEnter={() =>
                      setHoveredProjectColor(project.cursor_color || "#47BEAE")
                    }
                    onMouseLeave={() => setHoveredProjectColor(null)}
                    className="bd-project-card bg-brand-tan border-2 border-brand-black p-5 flex flex-col justify-between shadow-[6px_6px_0px_#1C1C1C] transition-transform hover:-translate-y-0.5 lg:w-[540px] lg:flex-shrink-0"
                  >
                    <div>
                      {/* Visual Preview or Uploaded Cover Image */}
                      <div className="mb-4 overflow-hidden border border-brand-black/20">
                        {project.cover_image_url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={project.cover_image_url}
                            alt={`${project.title} preview`}
                            className="w-full h-52 object-cover"
                          />
                        ) : (
                          <ProjectVisualFallback project={project} />
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-bold uppercase tracking-widest px-2.5 py-0.5 bg-brand-orange text-brand-black">
                          {project.context}
                        </span>
                        <span className="text-xs font-medium text-brand-black/75">
                          {project.project_type}
                        </span>
                      </div>

                      <h3 className="font-display-condensed text-3xl sm:text-4xl font-extrabold text-brand-black mb-2">
                        {project.title}
                      </h3>

                      <p className="text-sm sm:text-base text-brand-black/85 leading-relaxed mb-3">
                        {project.summary}
                      </p>

                      <ul className="space-y-1 text-xs sm:text-sm text-brand-black/80 mb-4 list-disc pl-4">
                        {project.implementation_details
                          .slice(0, 3)
                          .map((detail, i) => (
                            <li key={i}>{detail}</li>
                          ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-brand-black/20 flex items-center justify-between gap-2">
                      <span className="text-xs uppercase tracking-widest font-semibold text-brand-black/70 truncate">
                        {project.tech_stack.slice(0, 3).join(" • ")}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        {project.repo_url && (
                          <a
                            href={project.repo_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} GitHub repository`}
                            title="View GitHub Repository"
                            className="p-2.5 border-2 border-brand-black bg-white text-brand-black hover:bg-brand-orange transition-colors"
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        )}
                        <Link
                          href={`/projects/${project.slug}`}
                          className="bd-btn text-sm py-2.5 px-4 shrink-0"
                        >
                          <span>View Case Study</span>
                          <span className="bd-heart">
                            <HeartIcon className="w-4 h-4" color="#DE6D3E" />
                          </span>
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </ScallopedPanel>

          {/* 8. HEY, I'M SUSHANT! (Matches Big Dirty's full-bleed photo backdrop + dark box positioned cleanly clear of presenter) */}
          <section
            id="about"
            data-panel-id="about"
            className="portfolio-panel relative w-full min-h-[560px] lg:min-h-0 lg:h-screen lg:w-[1040px] bg-brand-black text-brand-tan flex-shrink-0 flex items-end justify-start p-5 sm:p-10 lg:p-14 overflow-hidden"
          >
            {/* Full-bleed Stage Presentation Backdrop */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/sushant-stage.jpg"
              alt="Sushant Nirate presenting a technical project on stage"
              className="absolute inset-0 w-full h-full object-cover object-[72%_18%] lg:object-[center_22%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/15"
            />

            {/* Dark Editorial Box (Bottom-left so Sushant & stage remain clearly visible) */}
            <div className="relative z-10 max-w-md w-full bg-brand-black/95 border-2 border-brand-orange p-6 sm:p-8 shadow-[8px_8px_0px_#DE6D3E]">
              <h2 className="font-display-condensed text-4xl sm:text-5xl font-extrabold text-brand-orange mb-3">
                HEY, I&apos;M {profile.name.split(" ")[0].toUpperCase()}!
              </h2>
              <p className="text-sm sm:text-base text-brand-tan/90 leading-relaxed">
                I&apos;m a B.Tech Information Technology student at Vidyalankar
                Institute of Technology (CGPA 9.1/10) building web platforms,
                Python desktop tools, and applied AI/ML solutions—from Smart
                India Hackathon 2025 to 24-hour team sprints and Technical
                Council workshops.
              </p>

              {profile.beyond_tech_published && profile.beyond_tech_bio && (
                <div className="mt-5 pt-4 border-t border-brand-tan/20">
                  <span className="font-script-label text-2xl text-brand-yellow block mb-1">
                    {profile.beyond_tech_title}
                  </span>
                  <p className="text-sm text-brand-tan/85 leading-relaxed whitespace-pre-line">
                    {profile.beyond_tech_bio}
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* 9. HACKATHONS & LEADERSHIP (Cream #F9F3E8) */}
          <ScallopedPanel
            id="hackathons"
            label="Hackathons & leadership"
            bgColor="#F9F3E8"
            borderColor="#DE6D3E"
            textColor="#1C1C1C"
            desktopWidthClass="lg:w-[1140px]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <h2 className="font-display-condensed text-4xl sm:text-5xl font-extrabold text-brand-orange mb-5">
                  BUILT UNDER PRESSURE &amp; IN TEAMS.
                </h2>

                <div className="space-y-4">
                  {hackathonsLeadership.map((item) => (
                    <article
                      key={item.id}
                      className="p-4 sm:p-5 bg-white border-2 border-brand-black shadow-[4px_4px_0px_#1C1C1C]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <span className="text-[11px] font-bold uppercase tracking-widest px-2 py-0.5 bg-brand-black text-brand-tan">
                          {item.kind === "hackathon"
                            ? "Hackathon"
                            : "Leadership"}
                        </span>
                        <span className="text-xs font-semibold text-brand-orange uppercase tracking-wider">
                          {item.period}
                        </span>
                      </div>
                      <h3 className="font-display-condensed text-2xl sm:text-3xl font-extrabold text-brand-black">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-brand-black/85 mt-1 leading-relaxed">
                        {item.description}
                      </p>
                      {item.details.length > 0 && (
                        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-brand-black/75">
                          {item.details.map((d, i) => (
                            <li key={i}>• {d}</li>
                          ))}
                        </ul>
                      )}
                    </article>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col items-center text-center gap-4">
                <WingedSparkIllustration className="w-44 h-40 sm:w-52 sm:h-48" />
                <p className="text-sm text-brand-black/80 max-w-xs">
                  Rapid prototyping, event coordination, and collaborative
                  problem solving.
                </p>
              </div>
            </div>
          </ScallopedPanel>

          {/* 10. TECHNICAL SKILLS & CERTIFICATES (Burnt Orange #DE6D3E) */}
          <ScallopedPanel
            id="skills-certificates"
            label="Skills & certificates"
            bgColor="#DE6D3E"
            borderColor="#F9F3E8"
            textColor="#1C1C1C"
            desktopWidthClass="lg:w-[1720px]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              {/* Skills Half */}
              <div id="skills" className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <h2 className="font-display-condensed text-4xl sm:text-5xl font-extrabold text-brand-black mb-5">
                    TECHNICAL TOOLKIT.
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
                    {skills.map((group) => (
                      <div
                        key={group.id}
                        className="p-4 bg-brand-tan border-2 border-brand-black"
                      >
                        <h3 className="font-display-condensed text-xl font-bold text-brand-orange mb-2">
                          {group.category}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {group.items.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 text-xs sm:text-sm font-medium bg-brand-black text-brand-tan"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Certificates Half */}
              <div
                id="certificates"
                className="lg:col-span-7 bg-brand-tan/95 border-2 border-brand-black p-5 sm:p-7"
              >
                <CertificateGallery
                  certificates={certificates}
                  driveFolderUrl={siteSettings.drive_folder_url}
                />
              </div>
            </div>
          </ScallopedPanel>

          {/* 11. CONTACT SECTION (Charcoal #1C1C1C) */}
          <ScallopedPanel
            id="contact"
            label="Let's connect"
            bgColor="#1C1C1C"
            borderColor="#F9F3E8"
            labelTextColor="#DFAC45"
            textColor="#F9F3E8"
            desktopWidthClass="lg:w-[1040px]"
          >
            <div className="max-w-3xl">
              <h2 className="font-display-condensed text-5xl sm:text-6xl font-extrabold text-brand-yellow mb-3">
                READY TO BUILD OR COLLABORATE?
              </h2>
              <p className="text-base sm:text-lg text-brand-tan/85 mb-8 max-w-xl leading-relaxed">
                Reach out directly for software development internships, AI/ML
                projects, hackathons, or technical collaborations.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <a
                  href={`mailto:${siteSettings.contact_email}`}
                  className="p-5 bg-brand-black-hover border border-brand-tan/25 hover:border-brand-orange transition-colors group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs uppercase tracking-widest text-brand-orange font-bold">
                      Email
                    </span>
                    <Mail
                      className="w-4 h-4 text-brand-yellow group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="text-base sm:text-lg font-medium text-brand-tan break-all">
                    {siteSettings.contact_email}
                  </div>
                </a>

                <a
                  href={formatPhoneHref(siteSettings.contact_phone)}
                  className="p-5 bg-brand-black-hover border border-brand-tan/25 hover:border-brand-orange transition-colors group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs uppercase tracking-widest text-brand-orange font-bold">
                      Phone
                    </span>
                    <Phone
                      className="w-4 h-4 text-brand-yellow group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="text-base sm:text-lg font-medium text-brand-tan">
                    {siteSettings.contact_phone}
                  </div>
                </a>

                <a
                  href={siteSettings.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 bg-brand-black-hover border border-brand-tan/25 hover:border-brand-orange transition-colors group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs uppercase tracking-widest text-brand-orange font-bold">
                      GitHub
                    </span>
                    <Github className="w-4 h-4 text-brand-yellow" aria-hidden="true" />
                  </div>
                  <div className="text-base font-medium text-brand-tan flex items-center gap-2">
                    <span>github.com/Sush2307</span>
                    <ArrowRight className="w-4 h-4 opacity-70" aria-hidden="true" />
                  </div>
                </a>

                <a
                  href={siteSettings.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 bg-brand-black-hover border border-brand-tan/25 hover:border-brand-orange transition-colors group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs uppercase tracking-widest text-brand-orange font-bold">
                      LinkedIn
                    </span>
                    <Linkedin className="w-4 h-4 text-brand-yellow" aria-hidden="true" />
                  </div>
                  <div className="text-base font-medium text-brand-tan flex items-center gap-2">
                    <span>linkedin.com/in/sushant-nirate</span>
                    <ArrowRight className="w-4 h-4 opacity-70" aria-hidden="true" />
                  </div>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${siteSettings.contact_email}`}
                  className="bd-btn bd-btn--orange"
                >
                  <span>Email {profile.name.split(" ")[0]}</span>
                  <span className="bd-heart">
                    <HeartIcon className="w-4 h-4" color="#1C1C1C" />
                  </span>
                </a>
                <a
                  href="/api/resume"
                  download={resumeDocument.download_filename}
                  className="bd-btn bd-btn--tan"
                >
                  <span>Download Resume PDF</span>
                  <Download className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </ScallopedPanel>

          {/* 12. FOOTER (Cream #F9F3E8) */}
          <footer
            id="footer"
            data-panel-id="footer"
            className="portfolio-panel w-full lg:w-[560px] bg-brand-tan text-brand-black px-6 py-12 sm:px-10 lg:px-12 flex flex-col justify-between flex-shrink-0 border-t-2 lg:border-t-0 lg:border-l-2 border-brand-black/15"
          >
            <div className="space-y-6">
              <FooterOvalBadge name={profile.name} />

              <p className="text-sm font-medium text-brand-black/80 leading-relaxed max-w-sm">
                {siteSettings.footer_tagline}
              </p>

              <div className="space-y-1.5 text-sm">
                <div>
                  <a
                    href={`mailto:${siteSettings.contact_email}`}
                    className="underline decoration-brand-orange underline-offset-4 hover:text-brand-orange"
                  >
                    {siteSettings.contact_email}
                  </a>
                </div>
                <div>
                  <a
                    href={formatPhoneHref(siteSettings.contact_phone)}
                    className="underline decoration-brand-orange underline-offset-4 hover:text-brand-orange"
                  >
                    {siteSettings.contact_phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <a
                  href={siteSettings.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Sushant Nirate on GitHub"
                  className="p-2.5 bg-brand-black text-brand-tan hover:bg-brand-orange hover:text-brand-black transition-colors"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={siteSettings.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Sushant Nirate on LinkedIn"
                  className="p-2.5 bg-brand-black text-brand-tan hover:bg-brand-orange hover:text-brand-black transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={siteSettings.drive_folder_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider border-2 border-brand-black hover:bg-brand-black hover:text-brand-tan transition-colors"
                >
                  Certificates Drive
                </a>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-brand-black/20 space-y-4">
              <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-4 gap-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateToSection(item.id)}
                    className="text-xs uppercase tracking-wider font-semibold text-brand-black/75 hover:text-brand-orange transition-colors"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className="flex items-center justify-between text-xs text-brand-black/65">
                <span>
                  &copy; {currentYear} {profile.name}. All rights reserved.
                </span>
                <Link
                  href="/admin"
                  className="hover:text-brand-orange underline underline-offset-2"
                >
                  Admin
                </Link>
              </div>
            </div>
          </footer>
        </div>
      </main>
      </div>
    </div>
  );
}
