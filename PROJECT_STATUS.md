# VeriScope — Project Status

Last updated: 2026-12-18
Primary development: ChatGPT
Independent QA: Claude
Latest code merge: `caca27ebfda79911e08dc1e339e802fd02c364de` (PR #10). A later documentation-only commit refreshes this status file.

## Phase tracker

Percentages below represent implementation completion, not automated end-to-end test coverage.

| Phase | Scope | Progress | Status |
|---|---|---:|---|
| 0 | Repository foundation and CI | 100% | Complete. PR #9 merged; CI and production deployment previously passed. |
| 1 | Frontend verification | 100% | User-approved complete. App routes, responsive layout patterns, navigation, workspace states, global error/404, public upload/rules sign-in gates and accurate Security/Privacy copy are implemented on the Phase 1 hardening branch. Browser/device interaction checks are intentionally tracked separately. |
| 2 | Database | 100% | Profiles, audit history, findings, documents, custom rules, ownership RLS, private storage bucket policies, constraints, triggers and supporting indexes are implemented. Applied a privilege-hardening migration to remove anon table access, prevent authenticated TRUNCATE/DDL-style table privileges, narrow profile grants and revoke direct client execution of trigger functions. Live grants, RLS policies, indexes, triggers and function permissions were read back and verified. |
| 3 | Backend | 100% | Implementation complete in PR #11: signed direct-to-private-storage uploads (20 MB per PDF), authenticated processing, owner-scoped findings, comparison, custom rules, CSV export, concurrency protection, bounded PDF decompression and incomplete-upload cleanup. Authenticated real-account E2E and cross-user isolation remain in Phase 7. |
| 4 | AI integration | 35% | Optional Gemini review module, explicit per-audit consent, evidence-quote validation and deterministic fallback are implemented on the Phase 4 branch. Provider configuration and end-to-end validation remain. |
| 5 | Storage and security | 70% | Private PDF-only bucket, ownership RLS, narrowed database grants and signed-upload work are present. Resumable uploads, retention/deletion automation and full security review remain. |
| 6 | Payments and SaaS system | 5% | Pricing page foundation exists. Checkout, webhooks, entitlements and subscription management remain. |
| 7 | Testing and production readiness | 20% | CI and database policy/grant verification exist. Full authenticated multi-user E2E, Sentry, performance testing and launch runbooks remain. |


## Phase 0 — complete

- PR #9 merged to main.
- Added `.gitignore`; removed tracked generated TypeScript build output.
- Added active GitHub Actions CI at `.github/workflows/ci.yml` for `npm ci`, TypeScript and production build.
- Removed the obsolete ZIP import workflow with write permissions.
- Project status and roadmap documentation added.
- Production deployment for main commit `10eef160c8dbfe5a134e791c241eacb41875b8f7` was READY.

## Integrated implementation — PR #10 merged

PR #10 was squash-merged as `caca27ebfda79911e08dc1e339e802fd02c364de`.

- Integrated authenticated audit endpoints, private PDF storage metadata, per-user access controls, embedded-text PDF extraction, deterministic findings and document comparison.
- Added custom audit rule CRUD APIs and a workspace rule manager.
- Replaced the simulated workspace result panel with actual saved audit records and report links.
- Added Google OAuth code, forgot-password and reset-password flows.
- Auth callback allows only safe workspace paths and the exact password-reset destination.
- Kept package.json aligned with the existing package-lock rather than carrying the stale dependency mismatch from old PR #7/#8.
- Old PR #7 and #8 were closed as superseded by PR #10.

## Verification

- PR #10 Vercel preview build reached READY for commit `210045c3a5b2c9004297ed5a86697b346c073c8a`.
- Preview compiled successfully, TypeScript check passed and 20/20 static pages generated.
- GitHub Actions CI for merge commit `caca27e` passed: dependency audit, install, TypeScript check and production build all completed successfully.
- Production Vercel deployment for merge commit `caca27e` reached READY and is aliased to `veriscope-nu.vercel.app`.
- Supabase project `pfnkkzgpcjuscrmabtft` is ACTIVE_HEALTHY.
- Five migrations are applied, including `20261218133437_phase_2_database_privilege_hardening`.
- RLS policies were inspected for profiles, audit runs, documents, findings and rules; owner-scoped policies use `auth.uid()`. Private Storage bucket is non-public, PDF-only and folder-scoped by user ID.\n- Phase 2 database privilege hardening revoked all table privileges from `anon`, removed authenticated `TRUNCATE` / `REFERENCES` / `TRIGGER` privileges, removed profile deletion, and limited trigger-function execution to the trigger mechanism. Read-back verification confirmed no `anon` table grants and no direct `anon` / `authenticated` execute on either public trigger function. Added user/audit and user/created indexes for documents and rules.
- Private storage bucket `veriscope-private-documents` is non-public and PDF-only.
- Supabase security advisor still reports leaked-password protection disabled. This is an Auth dashboard configuration item, not a database-schema task; it remains a pre-launch security action.

## Known limitations — do not describe as complete

- Current upload endpoint sends files through a Vercel function request and is capped at 4 MB. It is not suitable for 400–500 MB PDFs.
- Resumable direct-to-storage uploads and background document processing are not implemented.
- PDF extraction reads embedded text only. Scanned PDFs require OCR, which is not configured.
- Findings use deterministic rules; no external AI provider is configured. Results are not AI-verified.
- Electricity/solar audit logic is a foundation, not yet a comprehensive tariff, billing-cycle or solar-performance validator.
- Downloadable PDF/CSV reports, billing/subscriptions, Sentry integration and full automated E2E tests are not implemented.
- Google OAuth will not work until Google is enabled as a Supabase Auth provider and Google Cloud client credentials/redirect URLs are configured.
- Password recovery needs the production callback URL in Supabase Auth's redirect allowlist.

## Remaining actions

1. Verify the production deployment for commit `caca27e` reaches READY and GitHub Actions CI completes successfully.
2. In Supabase Auth, enable leaked-password protection.
3. Enable Google provider and configure Google OAuth client credentials and callback/redirect allowlist.
4. Add the production password-reset callback URL to Supabase Auth redirect URLs.
5. Run authenticated E2E tests with a real test account and safe sample PDFs; test cross-user access isolation.
6. Implement resumable direct-to-storage upload plus background processing before accepting large PDFs.
7. Add OCR, stronger electricity/solar-specific checks, downloadable reports, monitoring and billing before launch.


## Phase 3 — backend hardening (PR #11)

- Signed direct-to-private-storage uploads, authenticated processing, owner-scoped findings, comparison, custom rules and CSV export.
- Added bounded PDF decompression, fail-closed rate-limit behavior, explicit custom-rule lookup failures and cleanup of incomplete queued uploads.
- Current maximum is 20 MB per PDF. Resumable/TUS uploads, background processing, OCR and AI-verified findings are not implemented.
- Authenticated real-account upload/retry/comparison and cross-user isolation tests remain in Phase 7.


## Phase 4 — AI document intelligence (in progress)

- Added optional Google Gemini review after embedded-text extraction and deterministic checks.
- AI is opt-in per audit through an explicit consent checkbox. The provider receives extracted document text (up to 32,000 characters) and detected fields only when the user consents and server-side feature flag/API key are configured.
- AI findings are retained only when their evidence quote appears in the extracted document text. Deterministic findings remain if the provider is unavailable.
- AI results are suggestions requiring human verification, not a final financial determination.
- Configuration instructions: `VERISCOPE_AI_SETUP.md`. OCR, robust PDF parsing, validated electricity/solar tariff calculations and end-to-end tests remain.
