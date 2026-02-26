create table if not exists profiles (
  id uuid primary key,
  email text unique not null,
  full_name text,
  role text check (role in ('owner','admin','agent')) not null default 'agent',
  avatar_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists pricing (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  name_th text,
  description text,
  price numeric not null,
  price_type text check (price_type in ('session','monthly','package')) not null,
  is_active boolean not null default true,
  created_at timestamptz default now()
);

create table if not exists promotions (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  name text not null,
  discount_type text check (discount_type in ('percentage','fixed_amount')) not null,
  discount_value numeric not null,
  start_date date not null,
  end_date date not null,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table if not exists class_schedules (
  id uuid primary key default gen_random_uuid(),
  class_name text not null,
  instructor_name text not null,
  day_of_week int not null,
  start_time time not null,
  end_time time not null,
  max_capacity int not null,
  current_bookings int not null default 0,
  created_at timestamptz default now()
);

create table if not exists reply_templates (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  content text not null,
  content_th text,
  language text check (language in ('th','en','both')) not null default 'both',
  is_active boolean default true,
  usage_count int default 0,
  created_at timestamptz default now()
);

create table if not exists file_library (
  id uuid primary key default gen_random_uuid(),
  filename text not null,
  original_name text not null,
  file_type text not null,
  file_size bigint not null,
  mime_type text not null,
  storage_path text not null,
  public_url text,
  category text,
  tags text[],
  usage_count int not null default 0,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table if not exists sop_rules (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  content text not null,
  priority int not null default 10,
  auto_response_enabled boolean default true,
  escalation_required boolean default false,
  created_at timestamptz default now()
);

create table if not exists escalations (
  id uuid primary key default gen_random_uuid(),
  reason text not null,
  reason_category text check (reason_category in ('policy_risk','uncertain_response','customer_request','technical_error','complaint')) not null,
  status text check (status in ('open','in_progress','resolved','closed')) not null default 'open',
  priority text check (priority in ('low','medium','high','urgent')) not null default 'medium',
  assigned_to uuid references profiles(id),
  resolution_note text,
  created_at timestamptz not null default now()
);

create table if not exists conversations (
  id uuid primary key default gen_random_uuid(),
  channel text not null,
  external_id text,
  customer_name text,
  language text,
  created_at timestamptz default now()
);

create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid references conversations(id) on delete cascade,
  sender_type text not null,
  content text not null,
  ai_confidence numeric,
  created_at timestamptz default now()
);

-- Enable RLS
alter table profiles enable row level security;
alter table pricing enable row level security;
alter table promotions enable row level security;
alter table class_schedules enable row level security;
alter table reply_templates enable row level security;
alter table file_library enable row level security;
alter table sop_rules enable row level security;
alter table escalations enable row level security;
alter table conversations enable row level security;
alter table messages enable row level security;

-- Helper function
create or replace function public.current_user_role()
returns text
language sql
security definer
set search_path = public
as $$
  select role from profiles where id = auth.uid();
$$;

-- Profiles policies
create policy "profiles_select_self_or_admin" on profiles
for select using (id = auth.uid() or public.current_user_role() in ('owner','admin'));

create policy "profiles_insert_self" on profiles
for insert with check (id = auth.uid());

create policy "profiles_update_self_or_admin" on profiles
for update using (id = auth.uid() or public.current_user_role() in ('owner','admin'))
with check (id = auth.uid() or public.current_user_role() in ('owner','admin'));

-- Admin/agent read, admin write (owner/admin)
create policy "pricing_read_all_authenticated" on pricing
for select using (auth.uid() is not null);
create policy "pricing_write_admin" on pricing
for all using (public.current_user_role() in ('owner','admin'))
with check (public.current_user_role() in ('owner','admin'));

create policy "promotions_read_all_authenticated" on promotions
for select using (auth.uid() is not null);
create policy "promotions_write_admin" on promotions
for all using (public.current_user_role() in ('owner','admin'))
with check (public.current_user_role() in ('owner','admin'));

create policy "class_schedules_read_all_authenticated" on class_schedules
for select using (auth.uid() is not null);
create policy "class_schedules_write_admin" on class_schedules
for all using (public.current_user_role() in ('owner','admin'))
with check (public.current_user_role() in ('owner','admin'));

create policy "reply_templates_read_all_authenticated" on reply_templates
for select using (auth.uid() is not null);
create policy "reply_templates_write_admin" on reply_templates
for all using (public.current_user_role() in ('owner','admin'))
with check (public.current_user_role() in ('owner','admin'));

create policy "file_library_read_all_authenticated" on file_library
for select using (auth.uid() is not null);
create policy "file_library_write_admin" on file_library
for all using (public.current_user_role() in ('owner','admin'))
with check (public.current_user_role() in ('owner','admin'));

create policy "sop_rules_read_all_authenticated" on sop_rules
for select using (auth.uid() is not null);
create policy "sop_rules_write_admin" on sop_rules
for all using (public.current_user_role() in ('owner','admin'))
with check (public.current_user_role() in ('owner','admin'));

create policy "escalations_read_all_authenticated" on escalations
for select using (auth.uid() is not null);
create policy "escalations_write_admin_or_agent" on escalations
for all using (public.current_user_role() in ('owner','admin','agent'))
with check (public.current_user_role() in ('owner','admin','agent'));

create policy "conversations_read_all_authenticated" on conversations
for select using (auth.uid() is not null);
create policy "conversations_write_admin_or_agent" on conversations
for all using (public.current_user_role() in ('owner','admin','agent'))
with check (public.current_user_role() in ('owner','admin','agent'));

create policy "messages_read_all_authenticated" on messages
for select using (auth.uid() is not null);
create policy "messages_write_admin_or_agent" on messages
for all using (public.current_user_role() in ('owner','admin','agent'))
with check (public.current_user_role() in ('owner','admin','agent'));

-- Storage bucket policy recommendations (run in Supabase SQL editor after creating bucket 'files')
-- create policy "storage_files_read" on storage.objects for select using (bucket_id = 'files' and auth.uid() is not null);
-- create policy "storage_files_write_admin" on storage.objects for insert with check (bucket_id = 'files' and public.current_user_role() in ('owner','admin'));
-- create policy "storage_files_delete_admin" on storage.objects for delete using (bucket_id = 'files' and public.current_user_role() in ('owner','admin'));

