"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, FileSearch } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function SignupPage() {
  const [notice,setNotice] = useState(false);
  return <main className="flex min-h-screen items-center justify-center bg-[#F4F2EC] px-4 py-12">
    <div className="w-full max-w-md">
      <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-ink-muted hover:text-ink"><ArrowLeft className="h-4 w-4" /> Back to VeriScope</Link>
      <div className="rounded-3xl border border-border-warm bg-cream-elevated p-7 shadow-sm sm:p-9">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-charcoal text-[#F48B6C]"><FileSearch className="h-5 w-5" /></div>
        <p className="mt-7 font-mono text-[10px] uppercase tracking-[.16em] text-accent">GET STARTED</p><h1 className="mt-2 font-serif text-4xl">Create your account</h1><p className="mt-2 text-sm text-ink-muted">Set up a workspace for your document audit team.</p>
        <form className="mt-7 space-y-4" onSubmit={(e)=>{e.preventDefault();setNotice(true);}}>
          <label className="block text-sm font-medium">Full name<Input required autoComplete="name" placeholder="Your name" className="mt-2" /></label>
          <label className="block text-sm font-medium">Work email<Input type="email" required autoComplete="email" placeholder="you@company.com" className="mt-2" /></label>
          <label className="block text-sm font-medium">Organisation name<Input required placeholder="Company or team" className="mt-2" /></label>
          <label className="block text-sm font-medium">Password<Input type="password" required minLength={8} autoComplete="new-password" placeholder="At least 8 characters" className="mt-2" /></label>
          <button className="h-11 w-full rounded-lg bg-charcoal text-sm font-semibold text-cream">Create account</button>
        </form>
        {notice && <p role="status" className="mt-4 rounded-lg border border-border-warm bg-cream-muted p-3 text-xs leading-relaxed text-ink-muted">Account creation is a UI preview only. Authentication and email verification will be connected in the backend phase; no data was submitted.</p>}
        <p className="mt-6 text-center text-sm text-ink-muted">Already registered? <Link href="/login" className="font-semibold text-accent hover:underline">Sign in</Link></p>
      </div>
    </div>
  </main>;
}
