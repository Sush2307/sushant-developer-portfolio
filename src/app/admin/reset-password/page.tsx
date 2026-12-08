"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, KeyRound } from "lucide-react";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { HeartIcon } from "@/components/portfolio/Illustrations";

export default function AdminResetPasswordPage() {
  const supabase = createBrowserSupabaseClient();
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [isRecoveryMode, setIsRecoveryMode] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!supabase) return;

    const params = new URLSearchParams(window.location.search);
    if (params.get("recovery") === "1") {
      setIsRecoveryMode(true);
    }

    const code = params.get("code");
    if (code) {
      supabase.auth.exchangeCodeForSession(code).then(({ error }) => {
        if (error) {
          setStatus({ type: "error", text: error.message });
        } else {
          setIsRecoveryMode(true);
          window.history.replaceState({}, "", "/admin/reset-password?recovery=1");
        }
      });
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") {
        setIsRecoveryMode(true);
      }
    });
    return () => subscription.unsubscribe();
  }, [supabase]);

  const handleRequestReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      setStatus({
        type: "error",
        text: "Supabase environment variables are not configured.",
      });
      return;
    }

    setLoading(true);
    setStatus(null);
    const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent("/admin/reset-password?recovery=1")}`;
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo,
    });
    setLoading(false);

    if (error) {
      setStatus({ type: "error", text: error.message });
    } else {
      setStatus({
        type: "success",
        text: "If this email belongs to your admin account, a password reset link has been sent.",
      });
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setLoading(true);
    setStatus(null);
    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    });
    setLoading(false);

    if (error) {
      setStatus({ type: "error", text: error.message });
    } else {
      setStatus({
        type: "success",
        text: "Password updated. You can now sign in at /admin/login.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-brand-black text-brand-tan flex flex-col justify-between p-6">
      <div>
        <Link
          href="/admin/login"
          className="inline-flex items-center gap-2 text-sm text-brand-tan/80 hover:text-brand-orange transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Admin Login
        </Link>
      </div>

      <main className="max-w-md w-full mx-auto bg-brand-tan text-brand-black border-2 border-brand-orange p-8 shadow-[8px_8px_0px_#DE6D3E]">
        <div className="flex items-center justify-between mb-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-orange">
            <KeyRound className="w-3.5 h-3.5" />
            Password Recovery
          </span>
          <HeartIcon className="w-5 h-5" color="#DE6D3E" />
        </div>

        <h1 className="font-display-condensed text-4xl font-extrabold mb-2">
          {isRecoveryMode ? "SET NEW PASSWORD" : "RESET ADMIN PASSWORD"}
        </h1>
        <p className="text-sm text-brand-black/75 mb-6">
          {isRecoveryMode
            ? "Enter a strong new password for your single-admin account."
            : "Enter your administrator email address to receive a recovery link from Supabase Auth."}
        </p>

        {status && (
          <div
            role="status"
            className={`mb-4 p-3 border text-sm ${
              status.type === "error"
                ? "bg-red-100 border-red-700 text-red-900"
                : "bg-emerald-100 border-emerald-700 text-emerald-900"
            }`}
          >
            {status.text}
          </div>
        )}

        {isRecoveryMode ? (
          <form onSubmit={handleUpdatePassword} className="space-y-4">
            <div>
              <label
                htmlFor="new-password"
                className="block text-xs font-bold uppercase tracking-wider mb-1.5"
              >
                New Password (min 8 chars)
              </label>
              <input
                id="new-password"
                type="password"
                minLength={8}
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border-2 border-brand-black"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bd-btn w-full justify-between"
            >
              <span>{loading ? "Updating..." : "Update Password"}</span>
              <HeartIcon className="w-4 h-4" color="#DE6D3E" />
            </button>
          </form>
        ) : (
          <form onSubmit={handleRequestReset} className="space-y-4">
            <div>
              <label
                htmlFor="reset-email"
                className="block text-xs font-bold uppercase tracking-wider mb-1.5"
              >
                Admin Email
              </label>
              <input
                id="reset-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="sushantnirate23@gmail.com"
                className="w-full px-3.5 py-2.5 bg-white border-2 border-brand-black"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bd-btn w-full justify-between"
            >
              <span>{loading ? "Sending..." : "Send Reset Link"}</span>
              <HeartIcon className="w-4 h-4" color="#DE6D3E" />
            </button>
          </form>
        )}
      </main>

      <div className="text-center text-xs text-brand-tan/50">
        Sushant Nirate Portfolio CMS
      </div>
    </div>
  );
}
