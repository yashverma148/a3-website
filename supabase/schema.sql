create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  inquiry_type text not null check (inquiry_type in ('contact', 'career')),
  name text not null check (char_length(btrim(name)) between 1 and 120),
  email text not null check (
    char_length(btrim(email)) between 3 and 254
    and position('@' in email) > 1
  ),
  phone text not null default '' check (char_length(phone) <= 40),
  service text not null default '' check (char_length(service) <= 120),
  subject text not null default '' check (char_length(subject) <= 180),
  message text not null check (char_length(btrim(message)) between 1 and 12000),
  experience text not null default '' check (char_length(experience) <= 300),
  portfolio text not null default '' check (char_length(portfolio) <= 2048),
  status text not null default 'new' check (status in ('new', 'in_progress', 'closed'))
);

create index if not exists inquiries_created_at_idx on public.inquiries (created_at desc);
create index if not exists inquiries_status_created_at_idx on public.inquiries (status, created_at desc);

alter table public.inquiries enable row level security;

revoke all on public.inquiries from public, anon, authenticated;
grant insert (inquiry_type, name, email, phone, service, subject, message, experience, portfolio)
  on public.inquiries to anon, authenticated;
grant select on public.inquiries to authenticated;
grant update (status) on public.inquiries to authenticated;

drop policy if exists "Visitors can submit inquiries" on public.inquiries;
create policy "Visitors can submit inquiries"
  on public.inquiries for insert to anon, authenticated
  with check (
    inquiry_type in ('contact', 'career')
    and char_length(btrim(name)) between 1 and 120
    and char_length(btrim(email)) between 3 and 254
    and position('@' in email) > 1
    and char_length(btrim(message)) between 1 and 12000
  );

drop policy if exists "Admins can read inquiries" on public.inquiries;
create policy "Admins can read inquiries"
  on public.inquiries for select to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins can update inquiry status" on public.inquiries;
create policy "Admins can update inquiry status"
  on public.inquiries for update to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check (
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
    and status in ('new', 'in_progress', 'closed')
  );

-- Create the user in Supabase Auth first, then replace the email below and run
-- this separately to grant that account admin access.
-- update auth.users
-- set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
-- where email = 'YOUR_ADMIN_EMAIL';
