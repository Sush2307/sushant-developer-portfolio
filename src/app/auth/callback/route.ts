import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

function getSafeRedirectPath(rawNext: string | null): string {
  if (!rawNext || !rawNext.startsWith("/") || rawNext.startsWith("//")) {
    return "/admin";
  }
  return rawNext;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const nextPath = getSafeRedirectPath(searchParams.get("next"));

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    const setupUrl = new URL("/admin/login", request.url);
    setupUrl.searchParams.set("setup", "required");
    return NextResponse.redirect(setupUrl);
  }

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(new URL(nextPath, request.url));
    }
  } else if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({
      type,
      token_hash: tokenHash,
    });
    if (!error) {
      const target =
        type === "recovery" ? "/admin/reset-password?recovery=1" : nextPath;
      return NextResponse.redirect(new URL(target, request.url));
    }
  }

  const errorUrl = new URL("/admin/login", request.url);
  errorUrl.searchParams.set("error", "auth_callback_failed");
  return NextResponse.redirect(errorUrl);
}
