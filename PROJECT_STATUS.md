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
| 1 | Frontend verification | 90% | All 15 app page routes exist; responsive layout patterns, mobile navigation, workspace loading/empty/error states and branded global error/404 screens are implemented. Public product pages now gate real uploads and account-specific rules behind sign-in. Static route checks passed on the prior preview. Final visual/button interaction checks on mobile and desktop remain. |
| 2 | Database | 90% | Supabase PostgreSQL, auth foundation, profiles, audit history, migrations and RLS policies are implemented/inspected. Authenticated multi-user E2E and provider configuration remain. |
| 3 | Backend | 100% | Implementation complete in PR #11: signed direct-to-private-storage uploads (20 MB per PDF), authenticated processing, owner-scoped findings, comparison, custom rules, CSV export, processing concurrency protection, bounded PDF decompression and incomplete-upload cleanup. Latest GitHub CI and Vercel preview passed. Authenticated real-account E2E and cross-user isolation remain tracked in Phase 7. |
| 4 | AI integration | 10% | Embedded-text extraction and deterministic checks exist. AI document analysis, OCR-assisted analysis, electricity/solar-specific AI checks and evidence-grounded AI reports remain. |
| 5 | Storage and security | 65% | Private PDF-only bucket, owner-scoped access, validation and rate-limit foundation are implemented. Resumable uploads, complete recovery testing, retention/deletion controls and full security testing remain. |
| 6 | Payments and SaaS system | 5% | Pricing page foundation exists. Checkout, Stripe/Razorpay integration, webhooks, usage enforcement, billing history and subscription management remain. |
| 7 | Testing and production readiness | 15% | GitHub CI and Vercel build verification exist. Full functional/security/performance E2E, Sentry and production launch checklist remain.

## Phase 1 — frontend verification hardening (in progress)\n\n- Confirmed all 15 application page routes are present in the App Router tree.\n- Inspected preview responses for the public pages and verified that unauthenticated `/workspace` redirects to `/login`.\n- Added a sign-in gate to the public product-page upload panel so unauthenticated visitors are not shown a live upload form that would fail with 401.\n- Replaced the public product-page custom-rules API panel with a sign-in route; account-specific rules remain in the authenticated workspace.\n- Updated Security and Privacy pages to accurately describe the current authenticated private-storage upload flow and its 20 MB, embedded-text-only limitations.\n- Added global branded error recovery and 404 pages; workspace loading and workspace-specific error states already exist.\n- Static code review confirms mobile navigation, Escape-to-close behavior, responsive grids, empty states and form error/status messaging. Manual pointer/touch interaction and visual checks at real device breakpoints remain.\n\n## Phase 0 — complete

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
- PR #11 is open. CI and Vercel both reached READY for commit `b525b3ed60f190641e6f0cc4c35f6b1981d5e19f` (dependency audit, install, typecheck, production build all passed). A later CSV-export commit has been added and requires fresh CI/Vercel verification. This is not yet in production.
- Added atomic audit processing claims to reduce duplicate concurrent processing.
- Added owner-scoped CSV export for audit metadata, summary, extracted document fields, findings and result payload; leading whitespace/control characters are handled before formula-injection checks.
- Bounded PDF decompression (8 MB per stream / 32 MB aggregate) and extracted text output (500,000 characters) to reduce decompression-bomb and memory-exhaustion risk.
- Added owner-scoped cancellation for queued uploads, with atomic state reservation against concurrent processing; the client invokes cleanup after partial direct-upload failures.
- Upload-session creation now fails closed if the hourly-limit lookup errors; custom-rule lookup errors now fail processing explicitly instead of silently skipping rules.

## Known limitations — do not describe as complete

- PR #11 replaces the Vercel request-body upload path with direct-to-private-storage uploads up to 20 MB per PDF. It is not yet merged/deployed to production. 400–500 MB files are not supported.
- Resumable/TUS direct-to-storage uploads and background document processing are not implemented. The supported file limit remains 20 MB per PDF.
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
7. Add resumable/TUS uploads and background processing before accepting large PDFs.
8. Implement OCR and validated electricity/solar-specific checks.
9. Add PDF reports, billing/subscriptions, Sentry, and automated E2E coverage.
10. Complete Google OAuth and leaked-password protection configuration, then run authenticated cross-user tests before launch.
