import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getAllowedAdminEmail, isSupabaseConfigured } from "@/lib/supabase/env";

export interface AuthenticatedAdmin {
  userId: string;
  email: string;
}

export async function getAuthenticatedAdmin(): Promise<AuthenticatedAdmin | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return null;
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user || !user.email || user.is_anonymous) {
    return null;
  }

  const allowedEmail = getAllowedAdminEmail();
  if (allowedEmail && user.email.toLowerCase() !== allowedEmail) {
    return null;
  }

  return {
    userId: user.id,
    email: user.email,
  };
}

export async function requireAdminOrRedirect(): Promise<AuthenticatedAdmin> {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    redirect("/admin/login");
  }
  return admin;
}

export async function requireAdminApi(): Promise<AuthenticatedAdmin> {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    throw new Error("Unauthorized");
  }
  return admin;
}
