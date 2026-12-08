"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Lock } from "lucide-react";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { HeartIcon } from "@/components/portfolio/Illustrations";

function getSafeAdminRedirect(rawTarget: string | null): string {
  if (
    !rawTarget ||
    !rawTarget.startsWith("/admin") ||
    rawTarget.startsWith("//")
  ) {
    return "/admin";
  }
  return rawTarget;
}

function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = getSafeAdminRedirect(searchParams.get("redirectTo"));
  const queryError = searchParams.get("error");
  const setupRequired = searchParams.get("setup") === "required";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(() => {
    if (queryError === "unauthorized") {
      return "This account is not authorized to access the portfolio admin dashboard.";
    }
    if (queryError === "auth_callback_failed") {
      return "The authentication link is invalid or expired. Please try signing in or requesting a new reset link.";
    }
    return null;
  });
  const [loading, setLoading] = useState(false);

  const supabase = createBrowserSupabaseClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!supabase) {
      setError(
        "Supabase environment variables are not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local."
      );
      return;
    }

    setLoading(true);
    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError) {
        setError(signInError.message);
        setLoading(false);
        return;
      }

      router.push(redirectTo);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-black text-brand-tan flex flex-col justify-between p-6">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-brand-tan/80 hover:text-brand-orange transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Public Portfolio
        </Link>
      </div>

      <main className="max-w-md w-full mx-auto bg-brand-tan text-brand-black border-2 border-brand-orange p-8 shadow-[8px_8px_0px_#DE6D3E]">
        <div className="flex items-center justify-between mb-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-orange">
            <Lock className="w-3.5 h-3.5" />
            Single-Admin CMS
          </span>
          <HeartIcon className="w-5 h-5" color="#DE6D3E" />
        </div>

        <h1 className="font-display-condensed text-4xl font-extrabold mb-2">
          PORTFOLIO ADMIN LOGIN
        </h1>
        <p className="text-sm text-brand-black/75 mb-6">
          Sign in with your Supabase administrator email and password. Public
          registration is disabled.
        </p>

        {(!supabase || setupRequired) && (
          <div className="mb-5 p-3.5 bg-brand-yellow/40 border border-brand-black text-xs leading-relaxed">
            <strong>Setup required:</strong> Configure{" "}
            <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
            <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> in <code>.env.local</code>{" "}
            and create your single admin user in Supabase Auth.
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mb-4 p-3 bg-red-100 border border-red-700 text-red-900 text-sm"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-bold uppercase tracking-wider mb-1.5"
            >
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="sushantnirate23@gmail.com"
              className="w-full px-3.5 py-2.5 bg-white border-2 border-brand-black text-brand-black focus:border-brand-orange focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-bold uppercase tracking-wider mb-1.5"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-white border-2 border-brand-black text-brand-black focus:border-brand-orange focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bd-btn w-full justify-between disabled:opacity-60"
          >
            <span>{loading ? "Signing in..." : "Sign In to Dashboard"}</span>
            <span className="bd-heart">
              <HeartIcon className="w-4 h-4" color="#DE6D3E" />
            </span>
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-brand-black/15 flex items-center justify-between text-xs">
          <Link
            href="/admin/reset-password"
            className="underline hover:text-brand-orange"
          >
            Reset Password
          </Link>
          <span className="text-brand-black/60">Protected Route</span>
        </div>
      </main>

      <div className="text-center text-xs text-brand-tan/50">
        Sushant Nirate Portfolio CMS
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-brand-black text-brand-tan flex items-center justify-center p-6">
          <p className="text-sm">Loading admin login...</p>
        </div>
      }
    >
      <AdminLoginForm />
    </Suspense>
  );
}
