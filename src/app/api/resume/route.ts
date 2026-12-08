import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { getPublicPortfolioSnapshot } from "@/lib/portfolio-data";
import { sanitizeFilename } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET() {
  const { resumeDocument } = await getPublicPortfolioSnapshot();
  const downloadFilename = sanitizeFilename(
    resumeDocument.download_filename,
    "Sushant_Nirate_Resume.pdf"
  );

  // 1. Prefer the resume uploaded via Admin CMS (stored in public-assets)
  if (resumeDocument.file_url) {
    try {
      const upstream = await fetch(resumeDocument.file_url, {
        cache: "no-store",
      });
      if (upstream.ok) {
        const buffer = await upstream.arrayBuffer();
        return new NextResponse(buffer, {
          status: 200,
          headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename="${downloadFilename}"`,
            "Cache-Control": "no-store",
          },
        });
      }
    } catch {
      // Fall through to local file check if remote fetch fails
    }
  }

  // 2. Fallback to static workspace file at public/documents/resume.pdf
  const localResumePath = path.join(
    process.cwd(),
    "public",
    "documents",
    "resume.pdf"
  );

  try {
    const fileBytes = await fs.readFile(localResumePath);
    return new NextResponse(fileBytes, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${downloadFilename}"`,
        "Cache-Control": "public, max-age=300",
      },
    });
  } catch {
    return NextResponse.json(
      {
        error: "Resume PDF not yet uploaded.",
        instructions:
          "Add your PDF at public/documents/resume.pdf or upload it in /admin -> Resume Manager.",
      },
      { status: 404 }
    );
  }
}
