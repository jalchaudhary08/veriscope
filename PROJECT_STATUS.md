# VeriScope — PROJECT_STATUS

Last updated: 2026-12-18 · Current phase: **Phase 0 (audit + foundation)**
Legend: **Implemented** = code exists · **Deployed** = running on a Vercel deployment · **Verified** = confirmed by logs/checks/tests. Nothing is marked Verified unless stated.

## Roadmap

| # | Phase | Status |
|---|---|---|
| 0 | Project audit and foundation | In progress: this PR (see "Phase 0 changes") |
| 1 | Authentication and security | Partial: email auth on `main`; Google sign-in only in open PR #8 (unverified) |
| 2 | Dashboard and workspace | Implemented on `main` (commit `16a2f81`) |
| 3 | Secure large PDF upload system | Partial: PR #7 (open, unmerged), ~4 MB cap, not resumable |
| 4 | Electricity bill audit engine | Partial: rule-based only (regex text extraction), in PR #7 |
| 5 | Comparison, history, custom rules, reports | Partial: APIs in PR #7; no report download |
| 6 | OCR and AI-assisted analysis | Not started |
| 7 | Billing and subscriptions | Not started |
| 8 | Sentry, monitoring, production security | Not started (no Sentry package in code) |
| 9 | Complete testing, optimization, launch | Not started |

## Phase 0 changes (branch `phase-0-foundation`, based on `main` `16a2f81`)

- Added `.gitignore` (was missing) and untracked generated `tsconfig.tsbuildinfo`.
- Added CI definition at `docs/ci/ci.yml` (install with `npm ci`, `tsc --noEmit`, `npm run build`, informational `npm audit`). **Not active yet**: the GitHub app lacks the Workflows permission, so it could not be written to `.github/workflows/`. Move it manually (GitHub web: open file, edit, change path to `.github/workflows/ci.yml`).
- `package.json` and `package-lock.json` checked: root dependency lists match exactly; no mismatch found. (`npm ci` itself has not been run, because CI is not active.)
- Migration filename reconciled on PR #7 and PR #8 branches (repo-only; live DB untouched): `20261217140000_...` renamed to `20261217085504_phase_3_harden_audit_document_ownership_policy.sql`. Blob SHA identical (`e9cbe4f`), so content is byte-identical; it also matches the live `audit_documents` UPDATE policy.

## Verified repository state

- `main` = `16a2f81` (Phase 2). Audit flow on `main` is a sample simulation, not real PDF processing.
- PR #7 `phase-3-secure-audit-backend` and PR #8 `phase-4-sentry-auth-hardening`: open, not merged. PR #8 contains all PR #7 commits plus 3 Google sign-in commits (stacked). Merge #7 then #8, or #8 alone.
- Stale open PRs: #1, #3, #4.
- No tests, no eslint dependency, no typecheck script.
- Leftover `.github/workflows/import-veriscope-source.yml`: runs on every push to `main` with `contents: write`; extracts `veriscope-phase1-source.zip` if present. The ZIP is not in the repo and `src/` already exists, so it is obsolete. **Still present**: deleting it also needs the Workflows permission. Delete manually in the GitHub web UI.

## Vercel

- Project `veriscope`. Vercel bot comments on PR #7 and #8 report their latest previews as **Ready**.
- **Build logs not verified**: the Vercel connector returned 403/404 for this project. Previews are "reported Ready", not log-confirmed.
- Production deployment status: not inspected.

## Supabase (`pfnkkzgpcjuscrmabtft`)

- 4 migrations applied (including both Phase 3 ones); live DB is ahead of `main`.
- RLS verified via `pg_policies` on `profiles`, `audit_runs`, `audit_findings`, `audit_rules`, `audit_documents`, and storage policies for bucket `veriscope-private-documents`.
- Security advisor: only "Leaked password protection disabled" (enable in Supabase Auth settings).

## Sentry

- No `@sentry/nextjs` on `main` or PR #8's branch: not implemented in code. No Sentry tool available, so the Sentry project is unverified.

## Known product limits (PR #7)

Regex PDF text extractor (embedded text only), no OCR, no AI, ~4 MB upload through a Next API route (not resumable), no report download, no billing, per-user isolation only (no team workspaces).

## Blockers

1. GitHub app has no **Workflows** permission: cannot add or delete files under `.github/workflows/`.
2. Vercel connector cannot access project `veriscope` (build logs unreadable).
3. No Sentry connector.
4. Claude sandbox has no network: no local `npm ci` / `tsc` / `next build`. Only GitHub Actions or Vercel can verify builds.

## Exact next action

1. Owner: give the GitHub app **Workflows: Read and write** (or add the files manually): move `docs/ci/ci.yml` to `.github/workflows/ci.yml` and delete `import-veriscope-source.yml`.
2. Confirm the CI check passes on the Phase 0 PR (and check Vercel preview).
3. Wait for owner approval before merging #7/#8 or touching production. Do not start Phase 1 before that.
