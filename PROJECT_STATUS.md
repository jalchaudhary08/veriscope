# VeriScope — Project Status

Last updated: 2026-12-18
Primary development: ChatGPT
Independent QA: Claude
Latest code merge: `caca27ebfda79911e08dc1e339e802fd02c364de` (PR #10). A later documentation-only commit refreshes this status file.

## Phase tracker

Percentages below are implementation estimates, not end-to-end test coverage.

| Phase | Scope | Progress | Status |
|---|---|---:|---|
| 0 | Repository foundation and CI | 100% | Complete. PR #9 merged. GitHub CI and production deployment passed. |
| 1 | Authentication and security | 80% | Email/password auth, Google OAuth code, forgot-password and reset-password flows are merged. Google provider credentials/redirect allowlist and leaked-password protection still require dashboard configuration and verification. |
| 2 | Dashboard, workspace and account data | 90% | Workspace, history/detail pages, real saved-audit list and saved custom-rule manager are merged. Authenticated multi-user E2E and UI checks remain. |
| 3 | Secure upload and audit backend | 80% | PR #11 adds signed direct-to-private-storage uploads (20 MB per PDF), authenticated processing and concurrency protection. CI and Vercel passed at commit `b525b3e`; CSV export added afterward and needs a fresh build. Manual authenticated upload and cross-user tests remain. |\n| 4 | OCR and audit accuracy | 10% | Embedded-text extraction exists. OCR and utility-specific tariff/solar validation remain unimplemented. |\n| 5 | Customer reports | 25% | Audit detail view and owner-scoped CSV export are implemented on PR #11. PDF report, email delivery and report-sharing controls remain. |\n| 6 | Billing and subscriptions | 0% | Pricing page exists; payment checkout, webhook reconciliation, entitlements and customer billing portal are not implemented. |\n| 7 | Monitoring and quality | 15% | CI typecheck/build and dependency audit exist. Sentry, automated unit/integration/E2E coverage and alerting remain. |\n| 8 | Production launch readiness | 0% | Requires all provider configuration, manual E2E, security review, performance checks and operational runbooks.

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
- Four migrations are applied: `20261215074606`, `20261215074617`, `20261217052609`, `20261217085504`.
- RLS policies were inspected for profiles, audit runs, documents, findings, rules and private storage. They scope access to `auth.uid()`.
- Private storage bucket `veriscope-private-documents` is non-public and PDF-only.
- Supabase security advisor warning remains: leaked-password protection is disabled.

## Phase 3 hardening — PR #11 open

- Added authenticated upload-session creation with short-lived signed upload tokens.
- Browser uploads PDF bytes directly to the existing private Supabase Storage bucket, avoiding the Vercel function request-body limit.
- Added an authenticated processing endpoint that verifies stored size and PDF signature before extracting embedded text and saving findings.
- Raised the per-PDF application limit from 4 MB to the bucket's existing 20 MB cap.
- PR #11 is open. CI and Vercel both reached READY for commit `b525b3ed60f190641e6f0cc4c35f6b1981d5e19f` (dependency audit, install, typecheck, production build all passed). A later CSV-export commit has been added and requires fresh CI/Vercel verification. This is not yet in production.\n- Added atomic audit processing claims to reduce duplicate concurrent processing.\n- Added owner-scoped CSV export for audit metadata, summary, extracted document fields, findings and result payload; CSV formula-leading values are escaped.

## Known limitations — do not describe as complete

- PR #11 replaces the Vercel request-body upload path with direct-to-private-storage uploads up to 20 MB per PDF. It is not yet merged/deployed to production. 400–500 MB files are not supported.
- Resumable/TUS direct-to-storage uploads and background document processing are not implemented.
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
7. Add resumable/TUS uploads and background processing before accepting large PDFs.\n8. Implement OCR and validated electricity/solar-specific checks.\n9. Add PDF reports, billing/subscriptions, Sentry, and automated E2E coverage.\n10. Complete Google OAuth and leaked-password protection configuration, then run authenticated cross-user tests before launch.
