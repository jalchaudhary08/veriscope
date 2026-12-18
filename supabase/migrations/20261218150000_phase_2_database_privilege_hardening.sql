-- Phase 2 database privilege hardening.
-- Keep row-level ownership policies, but remove broad default grants that bypass RLS
-- (notably TRUNCATE) and expose no table privileges to the anon role.

revoke all privileges on table
  public.profiles,
  public.audit_runs,
  public.audit_findings,
  public.audit_documents,
  public.audit_rules
from anon;

revoke truncate, references, trigger on table
  public.profiles,
  public.audit_runs,
  public.audit_findings,
  public.audit_documents,
  public.audit_rules
from authenticated;

revoke delete on table public.profiles from authenticated;

grant select, insert, update on table public.profiles to authenticated;
grant select, insert, update, delete on table public.audit_runs to authenticated;
grant select, insert, update, delete on table public.audit_findings to authenticated;
grant select, insert, update, delete on table public.audit_documents to authenticated;
grant select, insert, update, delete on table public.audit_rules to authenticated;

-- Trigger functions are invoked by their triggers; clients do not need EXECUTE.
revoke execute on function public.set_updated_at() from public, anon, authenticated;

-- Support account-scoped document history and rule listing.
create index if not exists audit_documents_user_audit_idx
  on public.audit_documents (user_id, audit_id);

create index if not exists audit_rules_user_created_idx
  on public.audit_rules (user_id, created_at desc);
