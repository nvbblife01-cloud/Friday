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

