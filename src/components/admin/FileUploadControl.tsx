"use client";

import React, { useState } from "react";
import { Upload } from "lucide-react";

export interface UploadResult {
  url: string;
  storage_path: string;
  bucket: "public-assets" | "admin-drafts";
  mime_type: string;
  size_bytes: number;
}

export function FileUploadControl({
  label,
  accept,
  category,
  visibility = "public",
  onUploaded,
}: {
  label: string;
  accept: string;
  category: "profile" | "project" | "certificate" | "resume" | "og" | "other";
  visibility?: "public" | "private";
  onUploaded: (result: UploadResult) => void;
}) {
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setError(null);
    setProgress(5);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("category", category);
    formData.append("visibility", visibility);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/admin/upload");

    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) {
        const pct = Math.min(95, Math.round((e.loaded / e.total) * 100));
        setProgress(pct);
      }
    };

    xhr.onload = () => {
      try {
        const json = JSON.parse(xhr.responseText);
        if (xhr.status >= 200 && xhr.status < 300) {
          setProgress(100);
          onUploaded(json as UploadResult);
          setTimeout(() => setProgress(null), 1200);
        } else {
          setProgress(null);
          setError(json.error || "Upload failed.");
        }
      } catch {
        setProgress(null);
        setError("Unexpected server response during upload.");
      }
    };

    xhr.onerror = () => {
      setProgress(null);
      setError("Network error while uploading file.");
    };

    xhr.send(formData);
    event.target.value = "";
  };

  return (
    <div className="space-y-1.5">
      <label className="inline-flex items-center gap-2 px-3.5 py-2 bg-brand-black text-brand-tan text-xs font-bold uppercase tracking-wider cursor-pointer hover:bg-brand-orange hover:text-brand-black transition-colors">
        <Upload className="w-3.5 h-3.5" />
        <span>{label}</span>
        <input
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="sr-only"
        />
      </label>

      {progress !== null && (
        <div className="w-full max-w-xs">
          <div className="h-2 bg-brand-black/15 overflow-hidden">
            <div
              className="h-full bg-brand-orange transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-[11px] text-brand-black/70 mt-0.5">
            Uploading... {progress}%
          </p>
        </div>
      )}

      {error && (
        <p role="alert" className="text-xs text-red-700 font-medium">
          {error}
        </p>
      )}
    </div>
  );
}
