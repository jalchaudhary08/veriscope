import Link from "next/link";
import { signUp } from "@/app/auth/actions";

type Props = { searchParams: Promise<{ error?: string; success?: string }> };

export default async function SignupPage({ searchParams }: Props) {
  const params = await searchParams;
  const error = params.error === "validation"
    ? "Enter your name, a valid email, and a password with at least 8 characters."
    : params.error === "signup" ? "We could not create your account. Check the email and try again." : "";
  const success = params.success === "check-email";

  return (
    <main className="flex min-h-screen items-center justify-center bg-cream px-4 py-12 text-ink">
      <section className="w-full max-w-md rounded-2xl border border-border-warm bg-cream-elevated p-7 shadow-sm sm:p-9">
        <Link href="/" className="font-serif text-2xl">VeriScope</Link>
        <p className="mt-6 font-mono text-xs uppercase tracking-[0.16em] text-accent">Create your account</p>
        <h1 className="mt-2 font-serif text-4xl">Start auditing</h1>
        <p className="mt-2 text-sm text-ink-muted">Create a secure account for your audit workspace.</p>
        {error && <p role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
        {success && <p role="status" className="mt-5 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">Check your inbox for the account confirmation link.</p>}
        <form action={signUp} className="mt-7 space-y-4">
          <label className="block text-sm font-medium">Full name
            <input required name="fullName" autoComplete="name" className="mt-1.5 w-full rounded-lg border border-border-warm bg-white px-3 py-3 outline-none focus:border-accent" />
          </label>
          <label className="block text-sm font-medium">Email
            <input required type="email" name="email" autoComplete="email" className="mt-1.5 w-full rounded-lg border border-border-warm bg-white px-3 py-3 outline-none focus:border-accent" />
          </label>
          <label className="block text-sm font-medium">Password
            <input required type="password" name="password" minLength={8} autoComplete="new-password" className="mt-1.5 w-full rounded-lg border border-border-warm bg-white px-3 py-3 outline-none focus:border-accent" />
          </label>
          <button className="w-full rounded-lg bg-charcoal px-4 py-3 font-medium text-white transition hover:opacity-90">Create account</button>
        </form>
        <p className="mt-6 text-center text-sm text-ink-muted">Already registered? <Link className="font-semibold text-accent underline" href="/login">Sign in</Link></p>
      </section>
    </main>
  );
}
