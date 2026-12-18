create table if not exists public.audit_documents (
 id uuid primary key default gen_random_uuid(),
 audit_id uuid not null references public.audit_runs(id) on delete cascade,
 user_id uuid not null references auth.users(id) on delete cascade,
 document_role text not null default 'primary' check (document_role in ('primary','comparison')),
 original_filename text not null, storage_path text not null unique,
 mime_type text not null check (mime_type='application/pdf'),
 file_size_bytes bigint not null check (file_size_bytes between 1 and 20971520),
 page_count integer, extracted_text text, extracted_fields jsonb not null default '{}'::jsonb,
 processing_status text not null default 'uploaded' check (processing_status in ('uploaded','processing','completed','failed')),
 processing_error text, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index if not exists audit_documents_audit_id_idx on public.audit_documents(audit_id);
create index if not exists audit_documents_user_id_idx on public.audit_documents(user_id);
alter table public.audit_documents enable row level security;
create policy "Users read own audit documents" on public.audit_documents for select to authenticated using ((select auth.uid())=user_id);
create policy "Users insert own audit documents" on public.audit_documents for insert to authenticated with check ((select auth.uid())=user_id and exists(select 1 from public.audit_runs r where r.id=audit_id and r.user_id=(select auth.uid())));
create policy "Users update own audit documents" on public.audit_documents for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create policy "Users delete own audit documents" on public.audit_documents for delete to authenticated using ((select auth.uid())=user_id);
create trigger set_audit_documents_updated_at before update on public.audit_documents for each row execute function public.set_updated_at();

create table if not exists public.audit_rules (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
 name text not null check(char_length(name) between 2 and 100),
 field_key text not null check(field_key in ('account_number','billing_period','total_amount','due_date','meter_number','units_consumed','rate_per_unit','tax_amount','invoice_number')),
 operator text not null check(operator in ('equals','not_equals','greater_than','less_than','exists','not_exists')),
 expected_value text, severity text not null default 'medium' check(severity in ('info','low','medium','high','critical')),
 enabled boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 constraint audit_rules_expected_value_required check(operator in ('exists','not_exists') or expected_value is not null)
);
create index if not exists audit_rules_user_id_idx on public.audit_rules(user_id);
alter table public.audit_rules enable row level security;
create policy "Users manage own audit rules" on public.audit_rules for all to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create trigger set_audit_rules_updated_at before update on public.audit_rules for each row execute function public.set_updated_at();

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('veriscope-private-documents','veriscope-private-documents',false,20971520,array['application/pdf'])
on conflict(id) do update set public=false,file_size_limit=20971520,allowed_mime_types=array['application/pdf'];
create policy "VeriScope upload own folder" on storage.objects for insert to authenticated with check(bucket_id='veriscope-private-documents' and (storage.foldername(name))[1]=(select auth.uid())::text);
create policy "VeriScope read own folder" on storage.objects for select to authenticated using(bucket_id='veriscope-private-documents' and (storage.foldername(name))[1]=(select auth.uid())::text);
create policy "VeriScope delete own folder" on storage.objects for delete to authenticated using(bucket_id='veriscope-private-documents' and (storage.foldername(name))[1]=(select auth.uid())::text);
