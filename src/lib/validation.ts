import type { PublishStatus } from "@/types/portfolio";

export function sanitizeText(value: unknown, maxLength = 2000): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, maxLength);
}

export function sanitizeOptionalText(value: unknown, maxLength = 2000): string | null {
  const cleaned = sanitizeText(value, maxLength);
  return cleaned.length > 0 ? cleaned : null;
}

export function sanitizeHttpUrl(value: unknown): string | null {
  const raw = sanitizeText(value, 1000);
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function sanitizeImageRef(value: unknown): string | null {
  const raw = sanitizeText(value, 1000);
  if (!raw) return null;
  if (raw.startsWith("/images/") && !raw.startsWith("//") && !raw.includes("..")) {
    return raw;
  }
  return sanitizeHttpUrl(raw);
}

export function sanitizeEmail(value: unknown): string {
  const raw = sanitizeText(value, 254).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw)) {
    throw new Error("Please provide a valid email address.");
  }
  return raw;
}

export function sanitizePhone(value: unknown): string {
  const raw = sanitizeText(value, 40);
  if (!/^[+\d][\d\s()-]{6,30}$/.test(raw)) {
    throw new Error("Please provide a valid phone number.");
  }
  return raw;
}

export function sanitizeSlug(value: unknown): string {
  const raw = sanitizeText(value, 120)
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (!raw) {
    throw new Error("A valid URL slug is required.");
  }
  return raw;
}

export function sanitizeStringArray(value: unknown, maxItems = 30): string[] {
  if (Array.isArray(value)) {
    return value
      .map((item) => sanitizeText(item, 400))
      .filter(Boolean)
      .slice(0, maxItems);
  }
  if (typeof value === "string") {
    return value
      .split(/\r?\n|,/)
      .map((item) => sanitizeText(item, 400))
      .filter(Boolean)
      .slice(0, maxItems);
  }
  return [];
}

export function sanitizeStatus(value: unknown): PublishStatus {
  if (value === "published" || value === "archived" || value === "draft") {
    return value;
  }
  return "draft";
}

export function sanitizeFilename(value: unknown, fallback = "Sushant_Nirate_Resume.pdf"): string {
  const raw = sanitizeText(value, 140).replace(/[^a-zA-Z0-9._-]/g, "_");
  if (!raw) return fallback;
  return raw.toLowerCase().endsWith(".pdf") ? raw : `${raw}.pdf`;
}

export function sanitizeColorHex(value: unknown, fallback = "#47BEAE"): string {
  const raw = sanitizeText(value, 16);
  return /^#[0-9a-fA-F]{6}$/.test(raw) ? raw.toUpperCase() : fallback;
}

export function formatPhoneHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function formatBytes(bytes: number | null | undefined): string {
  if (!bytes || bytes <= 0) return "—";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
