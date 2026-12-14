"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, FileSearch, LockKeyhole } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const [notice,setNotice] = useState(false);
  return <main className="flex min-h-screen items-center justify-center bg-[#F4F2EC] px-4 py-12">
    <div className="w-full max-w-md">
      <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-ink-muted hover:text-ink"><ArrowLeft className="h-4 w-4" /> Back to VeriScope</Link>
      <div className="rounded-3xl border border-border-warm bg-cream-elevated p-7 shadow-sm sm:p-9">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-charcoal text-[#F48B6C]"><FileSearch className="h-5 w-5" /></div>
        <p className="mt-7 font-mono text-[10px] uppercase tracking-[.16em] text-accent">WELCOME BACK</p><h1 className="mt-2 font-serif text-4xl">Sign in to VeriScope</h1><p className="mt-2 text-sm text-ink-muted">Access your organisation's document audit workspace.</p>
        <form className="mt-7 space-y-4" onSubmit={(e)=>{e.preventDefault();setNotice(true);}}>
          <label className="block text-sm font-medium">Work email<Input type="email" required placeholder="you@company.com" className="mt-2" /></label>
          <label className="block text-sm font-medium">Password<Input type="password" required minLength={8} placeholder="Enter your password" className="mt-2" /></label>
          <div className="flex justify-end"><Link href="/forgot-password" className="text-xs font-medium text-accent hover:underline">Forgot password?</Link></div>
          <button className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-charcoal text-sm font-semibold text-cream"> <LockKeyhole className="h-4 w-4" /> Continue</button>
        </form>
        {notice && <p role="status" className="mt-4 rounded-lg border border-border-warm bg-cream-muted p-3 text-xs leading-relaxed text-ink-muted">Sign-in is a UI preview only. Secure authentication will be connected in the backend phase; no credentials were sent.</p>}
        <p className="mt-6 text-center text-sm text-ink-muted">New to VeriScope? <Link href="/signup" className="font-semibold text-accent hover:underline">Create an account</Link></p>
      </div>
      <p className="mt-5 text-center text-xs text-ink-subtle">Secure account access · Production setup pending</p>
    </div>
  </main>;
}
