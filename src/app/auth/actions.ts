"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function readField(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function getSiteUrl() {
  const deploymentHost =
    process.env.VERCEL_ENV === "production"
      ? process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL
      : process.env.VERCEL_URL;
  // On preview deployments, always send OAuth back to that exact preview host.
  // NEXT_PUBLIC_SITE_URL is the canonical production domain and must not
  // override VERCEL_URL on preview builds.
  return (
    deploymentHost
      ? `https://${deploymentHost}`
      : process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ).replace(/\/$/, "");
}

export async function signInWithGoogle() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${getSiteUrl()}/auth/callback?next=/workspace`,
      queryParams: { prompt: "select_account" },
    },
  });

  if (error || !data.url) redirect("/login?error=google");
  redirect(data.url);
}

export async function signIn(formData: FormData) {
  const email = readField(formData, "email");
  const password = readField(formData, "password");
  if (!email || !password) redirect("/login?error=missing");

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) redirect("/login?error=credentials");

  const next = readField(formData, "next");
  redirect(next === "/workspace" || next.startsWith("/workspace/") ? next : "/workspace");
}

export async function signUp(formData: FormData) {
  const fullName = readField(formData, "fullName");
  const email = readField(formData, "email");
  const password = readField(formData, "password");

  if (!fullName || !email || password.length < 8) {
    redirect("/signup?error=validation");
  }

  const supabase = await createClient();
  const siteUrl = getSiteUrl();

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
      emailRedirectTo: `${siteUrl}/auth/callback?next=/workspace`,
    },
  });

  if (error) redirect("/signup?error=signup");
  if (data.session) redirect("/workspace");
  redirect("/signup?success=check-email");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}


export async function requestPasswordReset(formData: FormData) {
  const email = readField(formData, "email");
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    redirect("/forgot-password?error=validation");
  }
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${getSiteUrl()}/auth/callback?next=/reset-password`,
  });
  if (error) redirect("/forgot-password?error=request");
  redirect("/forgot-password?success=sent");
}

export async function updatePassword(formData: FormData) {
  const password = readField(formData, "password");
  const confirmation = readField(formData, "confirmPassword");
  if (password.length < 8 || password !== confirmation) {
    redirect("/reset-password?error=validation");
  }
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?error=callback");
  const { error } = await supabase.auth.updateUser({ password });
  if (error) redirect("/reset-password?error=update");
  redirect("/login?success=password-reset");
}
