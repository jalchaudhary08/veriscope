# VeriScope — Project Status

Last updated: 2026-12-18
Primary development: ChatGPT
Independent QA: Claude
Current checkpoint: Phase 0 merged; post-merge production deployment verification in progress

## Roadmap

| Phase | Scope | Status |
|---|---|---|
| 0 | Repository foundation, CI, migration history reconciliation | Merged to main in PR #9; GitHub Actions CI passed. Post-merge Vercel production deployment is still being verified. |
| 1 | Authentication and security | Partial: email/password auth is on main. Google OAuth code is in PR #8; provider setup and end-to-end sign-in are unverified. |
| 2 | Dashboard and workspace | Implemented on main: dashboard, workspace, audit history/detail and settings foundation. Production READY had been observed before the Phase 0 merge; feature-level E2E remains incomplete. |
| 3 | Secure document upload | Partial: PR #7 is open and unmerged. Secure authenticated upload and storage ownership code exists; current API upload is small-file only and not resumable. |
| 4 | Electricity and solar bill audit engine | Partial: deterministic/rule-based extraction of embedded PDF text in PR #7. No OCR or AI provider is configured. |
| 5 | Document comparison, custom rules, history and reports | Partial: comparison/custom-rule APIs and history/detail foundation exist in PR #7/main; downloadable reports are not implemented. |
| 6 | OCR and AI-assisted analysis | Not started. |
| 7 | Billing and subscriptions | Not started. |
| 8 | Sentry, monitoring and production security hardening | Not started in app code; leaked-password protection was previously flagged for review in Supabase Auth. |
| 9 | Automated tests, end-to-end QA, performance and launch | Not started as a complete suite. |

## Phase 0 — verified result

- PR #9 was merged into `main` as commit `5b049d1b01941a9c72dbcc657ad358d2c6ea07dc`.
- GitHub Actions CI run `50219284736` passed. The install, TypeScript check and production build steps all passed; the informational dependency-audit job also completed successfully.
- Vercel production deployment for the merge commit was created and was still BUILDING at the last check. Do not mark the production deployment gate complete until Vercel reports READY.
- Added `.gitignore` for dependencies, build output, environment files, Vercel files and TypeScript build artifacts.
- Removed tracked generated `tsconfig.tsbuildinfo`.
- Added active GitHub Actions workflow at `.github/workflows/ci.yml` running `npm ci`, `npx tsc --noEmit`, and `npm run build`.
- Removed the obsolete source-archive import workflow that had write permissions.
- Added this project status and verification record.

## Current repository and open PRs

- Default branch: `main`; Phase 0 merge commit: `5b049d1`.
- PR #7: Phase 3 secure audit backend; open and unmerged. Contains authenticated upload/audit APIs, storage ownership controls, embedded-text PDF extraction, deterministic findings, custom rule evaluation and document comparison. Final build and authenticated end-to-end tests remain unverified.
- PR #8: Google sign-in; open and unmerged. Adds server-side Supabase Google OAuth flow. Requires Google OAuth provider credentials and redirect allowlisting, plus preview and end-to-end verification.
- PR #7 and #8 must not be merged until their branch relationship, merge conflicts, package/lockfile consistency and CI are checked.
- Phase 3 hardening migration filename was reconciled on both PR branches to `20261217085504_phase_3_harden_audit_document_ownership_policy.sql`; the live database was not modified by that reconciliation.

## Supabase

- Project `pfnkkzgpcjuscrmabtft` was previously observed as `ACTIVE_HEALTHY`.
- Previously observed applied migrations: `20261215074606`, `20261215074617`, `20261217052609`, `20261217085504`.
- Prior inspection found RLS enabled on user/audit tables and storage ownership policies.
- Leaked-password protection was previously flagged as disabled; verify and enable it in Supabase Auth settings.

## Known product limitations

- PR #7 extracts embedded PDF text only; scanned PDFs need OCR.
- No AI provider is configured; findings are deterministic/rule-based and are not AI-verified.
- Existing upload route sends file data through a Next.js API request and is not suitable for 400–500 MB files.
- Resumable direct-to-storage uploads and background processing are not implemented.
- Billing/subscriptions, downloadable reports, Sentry SDK and a full automated E2E suite are not implemented.

## Next actions

1. Confirm the post-merge Vercel deployment for commit `5b049d1` reaches READY; inspect build logs if it fails.
2. Verify the production alias serves the new deployment.
3. Review and repair PR #7 package/lockfile consistency and branch mergeability; run CI and authenticated upload tests before merging.
4. Review PR #8's branch relationship and OAuth provider configuration; verify end-to-end sign-in before merging.
5. Continue with the unfinished Phase 1 security checks and Phase 3 upload/audit verification without recreating already-merged Phase 1/2 work.
6. Claude remains independent QA/security reviewer; ChatGPT owns primary feature development.
