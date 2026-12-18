import Link from "next/link";
import { updatePassword } from "@/app/auth/actions";

type Props = { searchParams: Promise<{ error?: string }> };

export default async function ResetPasswordPage({ searchParams }: Props) {
  const params = await searchParams;
  return (
    <main className="flex min-h-screen items-center justify-center bg-cream px-4 py-12 text-ink">
      <section className="w-full max-w-md rounded-2xl border border-border-warm bg-cream-elevated p-7 shadow-sm sm:p-9">
        <Link href="/" className="font-serif text-2xl">VeriScope</Link>
        <p className="mt-6 font-mono text-xs uppercase tracking-[0.16em] text-accent">Secure account recovery</p>
        <h1 className="mt-2 font-serif text-4xl">Choose a new password</h1>
        <p className="mt-2 text-sm text-ink-muted">Open this page using the password reset link sent to your email.</p>
        {params.error && <p role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">Passwords must match and contain at least 8 characters. Your reset link must also be valid.</p>}
        <form action={updatePassword} className="mt-7 space-y-4">
          <label className="block text-sm font-medium">New password
            <input required type="password" name="password" minLength={8} autoComplete="new-password" className="mt-1.5 w-full rounded-lg border border-border-warm bg-white px-3 py-3 outline-none focus:border-accent" />
          </label>
          <label className="block text-sm font-medium">Confirm new password
            <input required type="password" name="confirmPassword" minLength={8} autoComplete="new-password" className="mt-1.5 w-full rounded-lg border border-border-warm bg-white px-3 py-3 outline-none focus:border-accent" />
          </label>
          <button className="w-full rounded-lg bg-charcoal px-4 py-3 font-medium text-white transition hover:opacity-90">Update password</button>
        </form>
        <Link href="/login" className="mt-6 block text-center text-sm text-accent underline">Back to sign in</Link>
      </section>
    </main>
  );
}
