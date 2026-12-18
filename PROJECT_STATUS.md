# VeriScope — Project Status

Last updated: 2026-12-18
Primary development: ChatGPT
Independent QA: Claude
Current phase: Phase 0 — foundation PR and CI verification

## Roadmap

| Phase | Scope | Status |
|---|---|---|
| 0 | Repository foundation, CI, migration history reconciliation | Implemented on `phase-0-foundation`; PR/CI verification pending |
| 1 | Authentication and security | Partial: email auth on main; Google OAuth code in PR #8, provider setup and E2E unverified |
| 2 | Dashboard and workspace | Implemented on main at `16a2f81`; production deployment reports READY |
| 3 | Secure document upload | Partial: PR #7; API upload currently small-file only, not resumable; large-file architecture not implemented |
| 4 | Electricity bill audit engine | Partial: deterministic/rule-based embedded PDF text extraction in PR #7; no AI/OCR |
| 5 | Comparison, custom rules, history, reports | Partial: APIs and history/detail foundation; downloadable reports not implemented |
| 6 | OCR and AI-assisted analysis | Not started |
| 7 | Billing and subscriptions | Not started |
| 8 | Sentry, monitoring, production security hardening | Not started in app code |
| 9 | Automated tests, end-to-end QA, performance and launch | Not started |

## Current repository state

- Default branch `main` remains at `16a2f81bb148a7b650bf97f768441c211d286dea`.
- Phase 0 branch: `phase-0-foundation`.
- Phase 0 branch contains: `.gitignore`, removal of tracked generated `tsconfig.tsbuildinfo`, `PROJECT_STATUS.md`, active GitHub Actions workflow at `.github/workflows/ci.yml`, and removal of the obsolete archive-import workflow.
- CI workflow runs `npm ci`, `npx tsc --noEmit`, `npm run build`; dependency audit is informational/non-blocking.
- CI has not yet been verified; it will run when the Phase 0 PR is opened.
- `package.json` and `package-lock.json` root dependency declarations on main match (including `@supabase/ssr 0.6.1` and `@supabase/supabase-js 2.57.4`). No lockfile mismatch was found.
- `.gitignore` on Phase 0 branch ignores dependencies, Next build output, environment files, Vercel files and TypeScript build artifacts.
- Obsolete `.github/workflows/import-veriscope-source.yml` was removed on the Phase 0 branch only; main is untouched.

## Open implementation PRs

- PR #7: Phase 3 secure audit backend; open, unmerged. Latest observed head `a2513f1`; GitHub currently reports mergeable=false. QA found a definite lockfile mismatch: package.json requests `@supabase/ssr 0.12.7` and `@supabase/supabase-js 2.120.1`, while package-lock.json still locks `0.6.1` and `2.57.4`. `npm ci` is expected to fail until lockfile is regenerated. Contains deterministic PDF/audit code; final build and authenticated E2E tests remain unverified.
- PR #8: Google sign-in; open, unmerged. Latest observed head `27e590c`; GitHub currently reports mergeable=false. It contains PR #7 changes plus Google OAuth changes. Same package.json/package-lock.json mismatch exists. Do not merge until branch relationship and conflicts are resolved and CI passes.
- The Phase 3 hardening migration filename was reconciled on both PR branches to `20261217085504_phase_3_harden_audit_document_ownership_policy.sql`. Both branches have identical blob SHA `e9cbe4ffafb68f7b38f10bd8d406e91d89bec3c2`; the live database was not modified.

## Supabase

- Project `pfnkkzgpcjuscrmabtft` is `ACTIVE_HEALTHY`.
- Applied migrations: `20261215074606`, `20261215074617`, `20261217052609`, `20261217085504`.
- Prior inspection found RLS enabled on the user/audit tables and storage ownership policies.
- Security advisor warning previously observed: leaked-password protection disabled. Must be reviewed/enabled in Auth settings.

## Vercel

- Production alias `veriscope-nu.vercel.app` currently resolves to a READY production deployment built from `main` commit `16a2f81`.
- This confirms deployment state, not feature-level end-to-end correctness.
- Preview build logs for PR #7/#8 have not been independently confirmed.

## Known product limitations

- PR #7 currently uses an embedded-text PDF extractor; scanned PDFs need OCR.
- No AI provider is configured; current findings are deterministic/rule-based, not AI-verified.
- Existing upload route sends file data through a Next.js API request and is not suitable for 400–500 MB uploads.
- Resumable direct-to-storage upload and background processing are not implemented.
- No billing/subscriptions, report download, Sentry SDK, or full automated E2E suite yet.

## Next actions

1. Phase 0 PR #9 is open from `phase-0-foundation` into `main`; CI run is in progress.
2. Wait for the new CI workflow; inspect actual Actions logs and fix failures.
3. Inspect Vercel preview build logs/status for the Phase 0 PR.
4. Only after Phase 0 CI passes, decide whether to merge Phase 0.
5. Review PR #7/#8 diffs and resolve mergeability before any merge. Never alter already-applied migrations or production data casually.
6. Claude acts as independent QA/security reviewer and bug-fix contributor on separate branches; ChatGPT owns primary feature development.
