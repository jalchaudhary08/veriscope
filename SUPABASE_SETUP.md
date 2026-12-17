# VeriScope deployment and Supabase setup

## Canonical site URL

Production URL: https://veriscope-nu.vercel.app

The app reads these public environment variables in Vercel:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (the Supabase publishable key is accepted here)
- `NEXT_PUBLIC_SITE_URL` (canonical production URL used for email confirmation callbacks)

Never put a Supabase service-role key in a `NEXT_PUBLIC_*` variable or browser code.

## Supabase Auth URL configuration

In Supabase Dashboard → Authentication → URL Configuration:

1. Set Site URL to `https://veriscope-nu.vercel.app`.
2. Add `https://veriscope-nu.vercel.app/auth/callback` to Redirect URLs.
3. Add `http://localhost:3000/auth/callback` for local development.
4. If testing a Vercel preview, add that exact preview deployment's `/auth/callback` URL before testing email confirmation from that preview.

The app uses the server-side `/auth/callback` route to exchange the one-time email confirmation code for a Supabase session.

## Current product boundary

- Email/password sign-up and sign-in use Supabase Auth.
- Workspace routes require a verified Supabase session.
- Profiles, audit runs and audit findings are stored in Supabase with Row Level Security.
- The current audit workflow is explicitly a **sample simulation**. It stores illustrative sample results and findings; it does not yet parse, extract or validate customer-uploaded PDFs.
- Do not upload confidential customer documents until a real document-processing pipeline, private file storage, retention/deletion controls and production privacy terms are implemented and verified.

## Data access

The browser uses only the Supabase publishable/anon key and authenticated user session. Row Level Security is the authorization boundary for profile and audit records. A service-role key is not used by the app.
