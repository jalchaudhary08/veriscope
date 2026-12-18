drop policy if exists "Users update own audit documents" on public.audit_documents;
create policy "Users update own audit documents"
on public.audit_documents for update to authenticated
using (
  user_id = (select auth.uid())
  and exists (
    select 1 from public.audit_runs r
    where r.id = audit_documents.audit_id
      and r.user_id = (select auth.uid())
  )
)
with check (
  user_id = (select auth.uid())
  and exists (
    select 1 from public.audit_runs r
    where r.id = audit_documents.audit_id
      and r.user_id = (select auth.uid())
  )
);
