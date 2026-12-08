"use client";

import React, { useState } from "react";
import { ExternalLink, Eye, FileText, X } from "lucide-react";
import type { CertificateRecord } from "@/types/portfolio";
import { HeartIcon } from "./Illustrations";

export function CertificateGallery({
  certificates,
  driveFolderUrl,
}: {
  certificates: CertificateRecord[];
  driveFolderUrl: string;
}) {
  const [selectedCert, setSelectedCert] = useState<CertificateRecord | null>(
    null
  );

  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h3 className="font-display-condensed text-3xl sm:text-4xl font-extrabold text-brand-black">
            Certificates &amp; Achievements
          </h3>
          <span className="text-xs uppercase tracking-widest font-semibold text-brand-black/80">
            {certificates.length} Entries
          </span>
        </div>

        <ul className="divide-y divide-brand-black/25 border-t border-b border-brand-black/25">
          {certificates.map((cert, index) => (
            <li
              key={cert.id}
              className="py-3 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                  <span className="font-display-condensed text-sm font-bold text-brand-tan bg-brand-black px-2 py-0.5 shrink-0">
                    0{index + 1}
                  </span>
                  <span className="font-medium text-brand-black text-base truncate">
                    {cert.title}
                  </span>
                </div>
                <p className="text-xs uppercase tracking-wider text-brand-black/75 mt-1 pl-9">
                  Issuer: {cert.issuer}
                </p>
              </div>

              {cert.file_url ? (
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1.5 bg-brand-tan text-brand-black border border-brand-black hover:bg-white transition-colors shrink-0"
                >
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  Preview
                </button>
              ) : (
                <span className="text-[11px] uppercase tracking-wider text-brand-black/65 shrink-0">
                  In Drive
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm text-brand-black/85 max-w-sm">
          Full certificate copies and verified files are stored in my public
          Google Drive folder.
        </p>

        <a
          href={driveFolderUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bd-btn shrink-0"
        >
          <span className="inline-flex items-center gap-2">
            View All Certificates
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="bd-heart">
            <HeartIcon className="w-4 h-4" color="#DE6D3E" />
          </span>
        </a>
      </div>

      {/* Preview Modal when an uploaded file exists */}
      {selectedCert && selectedCert.file_url && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Certificate preview: ${selectedCert.title}`}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="bg-brand-tan text-brand-black max-w-3xl w-full border-4 border-brand-black p-5 sm:p-6 relative max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-brand-black/20">
              <div>
                <h4 className="font-display-condensed text-2xl font-bold">
                  {selectedCert.title}
                </h4>
                <p className="text-xs uppercase tracking-wider text-brand-black/75 mt-1">
                  Issuer: {selectedCert.issuer}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="p-2 bg-brand-black text-brand-tan hover:bg-brand-orange hover:text-brand-black transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 overflow-auto flex-1 min-h-[300px] bg-white border border-brand-black/20 flex items-center justify-center">
              {selectedCert.file_type === "pdf" ||
              selectedCert.file_url.toLowerCase().endsWith(".pdf") ? (
                <iframe
                  src={selectedCert.file_url}
                  title={selectedCert.title}
                  className="w-full h-[65vh]"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={selectedCert.file_url}
                  alt={`${selectedCert.title} certificate from ${selectedCert.issuer}`}
                  className="max-h-[65vh] w-auto object-contain"
                />
              )}
            </div>

            <div className="mt-4 flex justify-end">
              <a
                href={selectedCert.file_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider px-4 py-2 bg-brand-black text-brand-tan"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                Open File in New Tab
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
