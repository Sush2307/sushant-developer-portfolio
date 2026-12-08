import React from "react";
import type { ProjectRecord } from "@/types/portfolio";

export function HeartIcon({
  className = "w-5 h-5",
  color = "#DE6D3E",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 22"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 21.2L2.1 11.4C-0.3 9 -0.3 5 2.1 2.6C4.4 0.3 8.1 0.3 10.4 2.6L12 4.2L13.6 2.6C15.9 0.3 19.6 0.3 21.9 2.6C24.3 5 24.3 9 21.9 11.4L12 21.2Z"
        fill={color}
      />
    </svg>
  );
}

/**
 * Ticket / signboard scalloped inset frame seen across bigdirty.agency panels.
 * On desktop (lg+), renders crisp inward-notched corner borders and a straddling script badge.
 * On mobile (<lg), converts the script badge into a clean full-width section banner.
 */
export function ScallopedPanel({
  id,
  label,
  bgColor,
  borderColor = "#F9F3E8",
  textColor = "#1C1C1C",
  labelTextColor,
  noRight = false,
  noLeft = false,
  desktopWidthClass = "lg:w-[1040px]",
  children,
}: {
  id: string;
  label: string;
  bgColor: string;
  borderColor?: string;
  textColor?: string;
  labelTextColor?: string;
  noRight?: boolean;
  noLeft?: boolean;
  desktopWidthClass?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      data-panel-id={id}
      style={{ backgroundColor: bgColor, color: textColor }}
      className={`portfolio-panel relative w-full ${desktopWidthClass} flex-shrink-0 flex flex-col justify-center overflow-hidden`}
    >
      {/* Mobile full-width script ribbon */}
      <div
        className="lg:hidden w-full px-6 py-4 border-b-2 text-center"
        style={{
          borderColor: `${borderColor}40`,
          color: labelTextColor ?? borderColor,
        }}
      >
        <span className="font-script-label text-4xl font-bold tracking-wide">
          {label}
        </span>
      </div>

      {/* Desktop scalloped frame */}
      <div className="relative w-full h-full px-6 py-10 sm:px-10 lg:px-14 lg:py-12 flex flex-col justify-center">
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute inset-6"
          style={{
            borderTop: `2px solid ${borderColor}`,
            borderBottom: `2px solid ${borderColor}`,
            borderLeft: noLeft ? "none" : `2px solid ${borderColor}`,
            borderRight: noRight ? "none" : `2px solid ${borderColor}`,
          }}
        >
          {/* Scalloped corner cutouts */}
          {!noLeft && (
            <>
              <span
                className="absolute -top-[2px] -left-[2px] w-7 h-7 rounded-br-full"
                style={{
                  backgroundColor: bgColor,
                  borderRight: `2px solid ${borderColor}`,
                  borderBottom: `2px solid ${borderColor}`,
                }}
              />
              <span
                className="absolute -bottom-[2px] -left-[2px] w-7 h-7 rounded-tr-full"
                style={{
                  backgroundColor: bgColor,
                  borderRight: `2px solid ${borderColor}`,
                  borderTop: `2px solid ${borderColor}`,
                }}
              />
            </>
          )}
          {!noRight && (
            <>
              <span
                className="absolute -top-[2px] -right-[2px] w-7 h-7 rounded-bl-full"
                style={{
                  backgroundColor: bgColor,
                  borderLeft: `2px solid ${borderColor}`,
                  borderBottom: `2px solid ${borderColor}`,
                }}
              />
              <span
                className="absolute -bottom-[2px] -right-[2px] w-7 h-7 rounded-tl-full"
                style={{
                  backgroundColor: bgColor,
                  borderLeft: `2px solid ${borderColor}`,
                  borderTop: `2px solid ${borderColor}`,
                }}
              />
            </>
          )}

          {/* Centered handwritten script badge straddling top border */}
          <div className="absolute -top-5 left-1/2 -translate-x-1/2 px-5">
            <span
              className="font-script-label text-[34px] font-bold px-3 whitespace-nowrap"
              style={{
                backgroundColor: bgColor,
                color: labelTextColor ?? borderColor,
              }}
            >
              {label}
            </span>
          </div>
        </div>

        <div className="relative z-10 lg:px-6 lg:pt-6">{children}</div>
      </div>
    </section>
  );
}

/**
 * Original etched-ink developer emblem for the Hero section.
 */
export function HeroCrestIllustration({ className = "w-28 h-28" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Etched outer compass ring */}
      <circle
        cx="70"
        cy="70"
        r="58"
        stroke="#1C1C1C"
        strokeWidth="2"
        strokeDasharray="4 4"
      />
      <circle cx="70" cy="70" r="46" stroke="#1C1C1C" strokeWidth="1.5" />
      {/* Interlocking code brackets & circuit antlers */}
      <path
        d="M44 50L26 70L44 90"
        stroke="#1C1C1C"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M96 50L114 70L96 90"
        stroke="#1C1C1C"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Top neural antlers */}
      <path
        d="M54 34L44 16M54 34L62 20M86 34L96 16M86 34L78 20"
        stroke="#1C1C1C"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="44" cy="14" r="3" fill="#DE6D3E" />
      <circle cx="96" cy="14" r="3" fill="#DE6D3E" />
      {/* Center terminal heart */}
      <path
        d="M70 87L56.5 73.5C53.2 70.2 53.2 64.8 56.5 61.5C59.6 58.4 64.7 58.4 67.8 61.5L70 63.7L72.2 61.5C75.3 58.4 80.4 58.4 83.5 61.5C86.8 64.8 86.8 70.2 83.5 73.5L70 87Z"
        fill="#DE6D3E"
        stroke="#1C1C1C"
        strokeWidth="2"
      />
      {/* Bottom hatch marks */}
      <path
        d="M52 106H88M58 112H82"
        stroke="#1C1C1C"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Original ink-etching owl-bot with code wings & orange heart eyes.
 */
export function CompassOwlIllustration({ className = "w-44 h-44" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Wings */}
      <path
        d="M42 78C20 82 14 114 34 134C42 120 48 106 50 92"
        stroke="#1C1C1C"
        strokeWidth="2.2"
        fill="#F9F3E8"
      />
      <path
        d="M138 78C160 82 166 114 146 134C138 120 132 106 130 92"
        stroke="#1C1C1C"
        strokeWidth="2.2"
        fill="#F9F3E8"
      />
      {/* Body */}
      <ellipse
        cx="90"
        cy="102"
        rx="42"
        ry="50"
        fill="#F9F3E8"
        stroke="#1C1C1C"
        strokeWidth="2.4"
      />
      {/* Ear tufts */}
      <path
        d="M56 58L44 38L70 50M124 58L136 38L110 50"
        stroke="#1C1C1C"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Spectacle eyes */}
      <circle
        cx="72"
        cy="78"
        r="15"
        fill="#FFFFFF"
        stroke="#1C1C1C"
        strokeWidth="2.2"
      />
      <circle
        cx="108"
        cy="78"
        r="15"
        fill="#FFFFFF"
        stroke="#1C1C1C"
        strokeWidth="2.2"
      />
      {/* Heart pupils */}
      <path
        d="M72 84L66.5 78.5C65.2 77.2 65.2 75 66.5 73.7C67.7 72.5 69.7 72.5 70.9 73.7L72 74.8L73.1 73.7C74.3 72.5 76.3 72.5 77.5 73.7C78.8 75 78.8 77.2 77.5 78.5L72 84Z"
        fill="#DE6D3E"
      />
      <path
        d="M108 84L102.5 78.5C101.2 77.2 101.2 75 102.5 73.7C103.7 72.5 105.7 72.5 106.9 73.7L108 74.8L109.1 73.7C110.3 72.5 112.3 72.5 113.5 73.7C114.8 75 114.8 77.2 113.5 78.5L108 84Z"
        fill="#DE6D3E"
      />
      {/* Beak + Chest code lines */}
      <path d="M85 88L90 98L95 88Z" fill="#DE6D3E" stroke="#1C1C1C" strokeWidth="1.8" />
      <path
        d="M72 112H108M66 121H114M74 130H106"
        stroke="#1C1C1C"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeDasharray="6 4"
      />
      {/* Talons */}
      <path
        d="M72 152V162M78 152V162M102 152V162M108 152V162"
        stroke="#1C1C1C"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Original seated timeline terminal-fox bot illustration.
 */
export function TimelineBotIllustration({ className = "w-32 h-32" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Ears / antennae */}
      <path
        d="M48 48L36 20L60 40M92 48L104 20L80 40"
        stroke="#F9F3E8"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Head & Body */}
      <rect
        x="42"
        y="40"
        width="56"
        height="42"
        rx="12"
        fill="#1C1C1C"
        stroke="#F9F3E8"
        strokeWidth="2.2"
      />
      <path
        d="M48 82H92L100 120H40L48 82Z"
        fill="#1C1C1C"
        stroke="#F9F3E8"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Eyes */}
      <circle cx="59" cy="60" r="5" fill="#DE6D3E" />
      <circle cx="81" cy="60" r="5" fill="#DE6D3E" />
      {/* Chest badge */}
      <path
        d="M60 98L54 103L60 108M80 98L86 103L80 108M72 96L68 110"
        stroke="#DFAC45"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Tail curl */}
      <path
        d="M98 114C118 114 126 96 116 84C110 77 100 84 104 92"
        stroke="#F9F3E8"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Original winged sprint spark illustration for Hackathons & Leadership.
 */
export function WingedSparkIllustration({ className = "w-44 h-44" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 160"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Left & Right Wings */}
      <path
        d="M68 78C46 54 18 48 12 66C24 68 38 74 44 82C26 84 18 92 22 102C36 98 52 96 66 96"
        stroke="#1C1C1C"
        strokeWidth="2.2"
        fill="#F9F3E8"
        strokeLinejoin="round"
      />
      <path
        d="M112 78C134 54 162 48 168 66C156 68 142 74 136 82C154 84 162 92 158 102C144 98 128 96 114 96"
        stroke="#1C1C1C"
        strokeWidth="2.2"
        fill="#F9F3E8"
        strokeLinejoin="round"
      />
      {/* Shield Core */}
      <path
        d="M90 36L116 52V88C116 108 90 126 90 126C90 126 64 108 64 88V52L90 36Z"
        fill="#DE6D3E"
        stroke="#1C1C1C"
        strokeWidth="2.6"
      />
      {/* Lightning / Build Flame */}
      <path
        d="M94 56L78 82H90L84 106L104 76H91L94 56Z"
        fill="#F9F3E8"
        stroke="#1C1C1C"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Footer Oval Badge inspired by reference closing stamp.
 */
export function FooterOvalBadge({ name }: { name: string }) {
  return (
    <div className="inline-flex flex-col items-center">
      <div className="relative border-2 border-brand-black rounded-[999px] px-8 py-5 bg-brand-tan text-center shadow-[4px_4px_0px_#DE6D3E]">
        <div className="flex justify-center mb-1">
          <HeartIcon className="w-5 h-5" color="#DE6D3E" />
        </div>
        <div className="font-script-label text-3xl font-bold text-brand-black">
          {name}
        </div>
        <div className="font-display-condensed text-xs tracking-[0.22em] text-brand-orange mt-1 font-bold">
          CODE • SYSTEMS • AI
        </div>
      </div>
    </div>
  );
}

/**
 * Structured architectural / workflow preview displayed on case study cards
 * when owner screenshots have not been uploaded yet.
 */
export function ProjectVisualFallback({ project }: { project: ProjectRecord }) {
  const getPipelineLabel = () => {
    if (project.slug.includes("auth")) return "OCR + SHA-256 PIPELINE";
    if (project.slug.includes("focus")) return "LOCAL-FIRST DESKTOP MONITOR";
    if (project.slug.includes("swasth")) return "WEBSOCKET + ML + CLAUDE AGENT";
    if (project.slug.includes("infomed")) return "1.18M RECORDS • 3-TIER SLM";
    return "SYSTEM ARCHITECTURE";
  };

  return (
    <div className="w-full h-full min-h-[205px] bg-brand-black text-brand-tan p-4 sm:p-5 flex flex-col justify-between border-2 border-brand-black">
      <div className="flex items-center justify-between gap-2 border-b border-brand-tan/20 pb-2.5">
        <span className="font-display-condensed text-base sm:text-lg tracking-wider text-brand-yellow">
          {getPipelineLabel()}
        </span>
        <span className="text-[11px] uppercase tracking-widest px-2 py-0.5 bg-brand-orange text-brand-black font-bold shrink-0">
          Architecture
        </span>
      </div>

      <div className="my-4 space-y-2.5">
        {project.user_flow.slice(0, 4).map((step, index) => (
          <div key={index} className="flex items-start gap-2.5 text-xs">
            <span className="font-display-condensed text-sm text-brand-orange font-bold shrink-0">
              0{index + 1}
            </span>
            <span className="text-brand-tan/90 leading-snug">{step}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-brand-tan/20">
        {project.tech_stack.slice(0, 5).map((tech) => (
          <span
            key={tech}
            className="text-[11px] px-2 py-0.5 border border-brand-tan/30 text-brand-tan/85"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
