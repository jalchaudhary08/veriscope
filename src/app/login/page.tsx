import Link from "next/link";
import { signIn, signInWithGoogle } from "@/app/auth/actions";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

type Props = { searchParams: Promise<{ error?: string; next?: string; success?: string }> };

export default async function LoginPage({ searchParams }: Props) {
  const supabase = await createClient();
  const { data: authData } = await supabase.auth.getClaims();
  if (authData?.claims?.sub) redirect("/workspace");

  const params = await searchParams;
  const message =
    params.error === "credentials" ? "Email or password is incorrect." :
    params.error === "missing" ? "Enter your email and password." :
    params.error === "callback" ? "Sign-in could not be completed. Try again." :
    params.error === "google" ? "Google sign-in is not configured yet. Please use email and password or contact support." : "";
  const successMessage = params.success === "password-reset" ? "Your password has been updated. Sign in with your new password." : "";

  return (
    <main className="flex min-h-screen items-center justify-center bg-cream px-4 py-12 text-ink">
      <section className="w-full max-w-md rounded-2xl border border-border-warm bg-cream-elevated p-7 shadow-sm sm:p-9">
        <Link href="/" className="font-serif text-2xl">VeriScope</Link>
        <p className="mt-6 font-mono text-xs uppercase tracking-[0.16em] text-accent">Secure workspace</p>
        <h1 className="mt-2 font-serif text-4xl">Welcome back</h1>
        <p className="mt-2 text-sm text-ink-muted">Sign in to access your audit workspace and saved reports.</p>
        {message && <p role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">{message}</p>}
        {successMessage && <p role="status" className="mt-5 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">{successMessage}</p>}
        <form action={signInWithGoogle} className="mt-7">
          <button type="submit" className="flex w-full items-center justify-center gap-3 rounded-lg border border-border-warm bg-white px-4 py-3 font-medium text-ink transition hover:bg-cream">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.65l-3.57-2.77c-.99.66-2.25 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.15v2.84A11 11 0 0 0 12 23Z"/><path fill="#FBBC05" d="M5.84 14.11A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.44.34-2.11V7.05H2.15A11 11 0 0 0 1 12c0 1.78.43 3.46 1.15 4.95l3.69-2.84Z"/><path fill="#EA4335" d="M12 5.36c1.62 0 3.06.56 4.2 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1a11 11 0 0 0-9.85 6.05l3.69 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"/></svg>
            Continue with Google
          </button>
        </form>
        <div className="my-5 flex items-center gap-3 text-xs text-ink-subtle"><span className="h-px flex-1 bg-border-warm" />OR CONTINUE WITH EMAIL<span className="h-px flex-1 bg-border-warm" /></div>
        <form action={signIn} className="space-y-4">
          <input type="hidden" name="next" value={params.next ?? "/workspace"} />
          <label className="block text-sm font-medium">Email
            <input required type="email" name="email" autoComplete="email" className="mt-1.5 w-full rounded-lg border border-border-warm bg-white px-3 py-3 outline-none focus:border-accent" />
          </label>
          <label className="block text-sm font-medium">Password
            <input required type="password" name="password" autoComplete="current-password" className="mt-1.5 w-full rounded-lg border border-border-warm bg-white px-3 py-3 outline-none focus:border-accent" />
          </label>
          <button className="w-full rounded-lg bg-charcoal px-4 py-3 font-medium text-white transition hover:opacity-90">Sign in</button>
          <div className="text-right"><Link href="/forgot-password" className="text-sm font-medium text-accent underline">Forgot password?</Link></div>
        </form>
        <p className="mt-6 text-center text-sm text-ink-muted">New to VeriScope? <Link className="font-semibold text-accent underline" href="/signup">Create an account</Link></p>
        <Link href="/" className="mt-5 block text-center text-xs text-ink-subtle">Back to home</Link>
      </section>
    </main>
  );
}
