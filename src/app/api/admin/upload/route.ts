import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { sanitizeText } from "@/lib/validation";

const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

const IMAGE_TYPES = new Map<string, string[]>([
  ["image/png", [".png"]],
  ["image/jpeg", [".jpg", ".jpeg"]],
  ["image/webp", [".webp"]],
]);

const PDF_TYPE = "application/pdf";

function hasPdfMagicBytes(buffer: Uint8Array): boolean {
  return (
    buffer.length >= 5 &&
    buffer[0] === 0x25 && // %
    buffer[1] === 0x50 && // P
    buffer[2] === 0x44 && // D
    buffer[3] === 0x46 && // F
    buffer[4] === 0x2d // -
  );
}

export async function POST(request: Request) {
  try {
    await requireAdminApi();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase is not configured." },
      { status: 503 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const category = sanitizeText(formData.get("category") ?? "other", 40);
    const visibility = sanitizeText(formData.get("visibility") ?? "public", 20);

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "A valid file must be selected." },
        { status: 400 }
      );
    }

    if (file.size <= 0 || file.size > MAX_FILE_BYTES) {
      return NextResponse.json(
        { error: "File size must be between 1 byte and 10 MB." },
        { status: 400 }
      );
    }

    const originalName = sanitizeText(file.name, 160);
    const lowerName = originalName.toLowerCase();
    const ext = lowerName.includes(".")
      ? `.${lowerName.split(".").pop()}`
      : "";
    const mimeType = file.type;
    const arrayBuffer = await file.arrayBuffer();
    const bytes = new Uint8Array(arrayBuffer);

    if (category === "resume") {
      if (mimeType !== PDF_TYPE || ext !== ".pdf" || !hasPdfMagicBytes(bytes)) {
        return NextResponse.json(
          { error: "Resume uploads must be a valid PDF file." },
          { status: 400 }
        );
      }
    } else if (category === "certificate") {
      const isValidPdf =
        mimeType === PDF_TYPE && ext === ".pdf" && hasPdfMagicBytes(bytes);
      const validImageExts = IMAGE_TYPES.get(mimeType);
      const isValidImage = Boolean(validImageExts && validImageExts.includes(ext));

      if (!isValidPdf && !isValidImage) {
        return NextResponse.json(
          {
            error:
              "Certificates must be PNG, JPG, WebP, or a valid PDF document.",
          },
          { status: 400 }
        );
      }
    } else {
      const validImageExts = IMAGE_TYPES.get(mimeType);
      if (!validImageExts || !validImageExts.includes(ext)) {
        return NextResponse.json(
          { error: "Media uploads must be PNG, JPG, or WebP images." },
          { status: 400 }
        );
      }
    }

    const bucket =
      visibility === "private" ? "admin-drafts" : "public-assets";
    const safeStem = originalName
      .replace(/\.[^.]+$/, "")
      .replace(/[^a-zA-Z0-9_-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "asset";

    const storagePath = `${category || "other"}/${Date.now()}-${safeStem}${ext}`;

    const { error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(storagePath, bytes, {
        contentType: mimeType,
        upsert: false,
      });

    if (uploadError) {
      return NextResponse.json(
        { error: uploadError.message },
        { status: 500 }
      );
    }

    let resolvedUrl = "";
    if (bucket === "public-assets") {
      const { data } = supabase.storage.from(bucket).getPublicUrl(storagePath);
      resolvedUrl = data.publicUrl;
    } else {
      const { data, error: signErr } = await supabase.storage
        .from(bucket)
        .createSignedUrl(storagePath, 3600);
      if (signErr) {
        return NextResponse.json({ error: signErr.message }, { status: 500 });
      }
      resolvedUrl = data.signedUrl;
    }

    const dbCategory = ["profile", "project", "certificate", "og"].includes(
      category
    )
      ? category
      : "other";

    if (category !== "resume") {
      await supabase.from("media_assets").insert({
        title: originalName,
        url: resolvedUrl,
        storage_path: storagePath,
        bucket,
        mime_type: mimeType,
        size_bytes: file.size,
        category: dbCategory,
      });
    }

    return NextResponse.json({
      url: resolvedUrl,
      storage_path: storagePath,
      bucket,
      mime_type: mimeType,
      size_bytes: file.size,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to upload file.",
      },
      { status: 500 }
    );
  }
}
