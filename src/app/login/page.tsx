import Link from "next/link";
import { signIn } from "@/app/auth/actions";

type Props = { searchParams: Promise<{ error?: string; next?: string }> };

export default async function LoginPage({ searchParams }: Props) {
  const params = await searchParams;
  const message =
    params.error === "credentials" ? "Email or password is incorrect." :
    params.error === "missing" ? "Enter your email and password." :
    params.error === "callback" ? "Email verification could not be completed. Try again." : "";

  return (
    <main className="flex min-h-screen items-center justify-center bg-cream px-4 py-12 text-ink">
      <section className="w-full max-w-md rounded-2xl border border-border-warm bg-cream-elevated p-7 shadow-sm sm:p-9">
        <Link href="/" className="font-serif text-2xl">VeriScope</Link>
        <p className="mt-6 font-mono text-xs uppercase tracking-[0.16em] text-accent">Secure workspace</p>
        <h1 className="mt-2 font-serif text-4xl">Welcome back</h1>
        <p className="mt-2 text-sm text-ink-muted">Sign in to access your audit workspace and saved reports.</p>
        {message && <p role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">{message}</p>}
        <form action={signIn} className="mt-7 space-y-4">
          <input type="hidden" name="next" value={params.next ?? "/workspace"} />
          <label className="block text-sm font-medium">Email
            <input required type="email" name="email" autoComplete="email" className="mt-1.5 w-full rounded-lg border border-border-warm bg-white px-3 py-3 outline-none focus:border-accent" />
          </label>
          <label className="block text-sm font-medium">Password
            <input required type="password" name="password" autoComplete="current-password" className="mt-1.5 w-full rounded-lg border border-border-warm bg-white px-3 py-3 outline-none focus:border-accent" />
          </label>
          <button className="w-full rounded-lg bg-charcoal px-4 py-3 font-medium text-white transition hover:opacity-90">Sign in</button>
        </form>
        <p className="mt-6 text-center text-sm text-ink-muted">New to VeriScope? <Link className="font-semibold text-accent underline" href="/signup">Create an account</Link></p>
        <Link href="/" className="mt-5 block text-center text-xs text-ink-subtle">Back to home</Link>
      </section>
    </main>
  );
}
