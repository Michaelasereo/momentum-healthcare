-- Momentum Healthcare website + CMS schema
-- Roles (from the Admin CMS design):
--   admin      – everything, incl. users and settings
--   operations – pages, blog, projects, reports, careers, media (no leads, no users)
--   sales      – leads only

create type staff_role as enum ('admin', 'operations', 'sales');
create type publish_status as enum ('draft', 'scheduled', 'published', 'archived');

-- ── Staff ────────────────────────────────────────────────────────────────
create table staff (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null,
  role staff_role not null default 'operations',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create or replace function staff_role_of(uid uuid) returns staff_role
language sql stable security definer set search_path = public as $$
  select role from staff where id = uid and active
$$;

create or replace function is_content_editor() returns boolean
language sql stable as $$ select staff_role_of(auth.uid()) in ('admin', 'operations') $$;

create or replace function is_admin() returns boolean
language sql stable as $$ select staff_role_of(auth.uid()) = 'admin' $$;

create or replace function can_see_leads() returns boolean
language sql stable as $$ select staff_role_of(auth.uid()) in ('admin', 'sales') $$;

-- ── Shared columns ───────────────────────────────────────────────────────
create or replace function touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

-- ── Pages (editable marketing copy, one row per route) ───────────────────
create table pages (
  id uuid primary key default gen_random_uuid(),
  path text unique not null,             -- e.g. '/', '/services/medical-tourism'
  title text not null,
  seo_title text,
  seo_description text,
  sections jsonb not null default '{}',  -- keyed section content, see src/lib/content.ts
  status publish_status not null default 'draft',
  updated_by uuid references staff (id),
  updated_at timestamptz not null default now()
);

-- ── Blog ─────────────────────────────────────────────────────────────────
create table posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text,
  body jsonb not null default '[]',      -- rich-text blocks from the editor
  category text,
  cover_image text,                      -- storage path in the media bucket
  cover_alt text,
  author_name text,
  read_minutes int,
  seo_title text,
  seo_description text,
  status publish_status not null default 'draft',
  published_at timestamptz,
  updated_at timestamptz not null default now()
);

-- ── Projects ─────────────────────────────────────────────────────────────
create table projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  summary text,
  service text,                          -- service slug
  client_name text,
  body jsonb not null default '[]',
  outcomes jsonb not null default '[]',
  cover_image text,
  cover_alt text,
  status publish_status not null default 'draft',
  published_at timestamptz,
  updated_at timestamptz not null default now()
);

-- ── Reports (downloadable files) ─────────────────────────────────────────
create table reports (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  summary text,
  category text,
  file_path text,                        -- storage path in the reports bucket
  cover_image text,
  pages int,
  status publish_status not null default 'draft',
  published_at timestamptz,
  updated_at timestamptz not null default now()
);

-- ── Careers ──────────────────────────────────────────────────────────────
create table jobs (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  company text not null default 'Momentum Healthcare', -- other companies we recruit for
  is_momentum_role boolean not null default true,
  location text,
  work_type text,                        -- Full-time, Contract…
  department text,
  summary text,
  body jsonb not null default '{}',      -- responsibilities, requirements, benefits
  closes_on date,
  status publish_status not null default 'draft',
  published_at timestamptz,
  updated_at timestamptz not null default now()
);

create table job_applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid references jobs (id) on delete set null,
  full_name text not null,
  email text not null,
  phone text,
  cv_path text,
  cover_note text,
  created_at timestamptz not null default now()
);

-- ── Media library ────────────────────────────────────────────────────────
create table media (
  id uuid primary key default gen_random_uuid(),
  path text unique not null,             -- storage path in the media bucket
  alt text,
  folder text default 'general',
  width int,
  height int,
  uploaded_by uuid references staff (id),
  created_at timestamptz not null default now()
);

-- ── Leads (contact + demo requests) and newsletter ───────────────────────
create table leads (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('contact', 'demo')),
  full_name text not null,
  email text not null,
  phone text,
  organisation text,
  interest text,                         -- service or product
  message text,
  source_page text,
  status text not null default 'new' check (status in ('new', 'contacted', 'qualified', 'won', 'lost')),
  assigned_to uuid references staff (id),
  notes text,
  created_at timestamptz not null default now()
);

create table newsletter_subscribers (
  email text primary key,
  created_at timestamptz not null default now()
);

-- updated_at triggers
create trigger t_pages before update on pages for each row execute function touch_updated_at();
create trigger t_posts before update on posts for each row execute function touch_updated_at();
create trigger t_projects before update on projects for each row execute function touch_updated_at();
create trigger t_reports before update on reports for each row execute function touch_updated_at();
create trigger t_jobs before update on jobs for each row execute function touch_updated_at();

-- ── Row level security ───────────────────────────────────────────────────
alter table staff enable row level security;
alter table pages enable row level security;
alter table posts enable row level security;
alter table projects enable row level security;
alter table reports enable row level security;
alter table jobs enable row level security;
alter table job_applications enable row level security;
alter table media enable row level security;
alter table leads enable row level security;
alter table newsletter_subscribers enable row level security;

-- Staff: everyone signed in can read their own row; admins manage all.
create policy staff_self on staff for select using (id = auth.uid() or is_admin());
create policy staff_admin on staff for all using (is_admin()) with check (is_admin());

-- Published content is public; editors manage everything.
create policy pages_public on pages for select using (status = 'published' or is_content_editor());
create policy pages_edit on pages for all using (is_content_editor()) with check (is_content_editor());

create policy posts_public on posts for select using (status = 'published' or is_content_editor());
create policy posts_edit on posts for all using (is_content_editor()) with check (is_content_editor());

create policy projects_public on projects for select using (status = 'published' or is_content_editor());
create policy projects_edit on projects for all using (is_content_editor()) with check (is_content_editor());

create policy reports_public on reports for select using (status = 'published' or is_content_editor());
create policy reports_edit on reports for all using (is_content_editor()) with check (is_content_editor());

create policy jobs_public on jobs for select using (status = 'published' or is_content_editor());
create policy jobs_edit on jobs for all using (is_content_editor()) with check (is_content_editor());

create policy media_public on media for select using (true);
create policy media_edit on media for all using (is_content_editor()) with check (is_content_editor());

-- Visitors can submit; only admin/sales can read or work leads.
create policy leads_insert on leads for insert with check (true);
create policy leads_read on leads for select using (can_see_leads());
create policy leads_update on leads for update using (can_see_leads()) with check (can_see_leads());
create policy leads_delete on leads for delete using (is_admin());

create policy applications_insert on job_applications for insert with check (true);
create policy applications_read on job_applications for select using (is_content_editor());

create policy newsletter_insert on newsletter_subscribers for insert with check (true);
create policy newsletter_read on newsletter_subscribers for select using (can_see_leads());

-- ── Storage ──────────────────────────────────────────────────────────────
insert into storage.buckets (id, name, public) values
  ('media', 'media', true),
  ('reports', 'reports', true),
  ('cvs', 'cvs', false)
on conflict (id) do nothing;

create policy "media read" on storage.objects for select using (bucket_id in ('media', 'reports'));
create policy "media write" on storage.objects for insert with check (bucket_id in ('media', 'reports') and is_content_editor());
create policy "media update" on storage.objects for update using (bucket_id in ('media', 'reports') and is_content_editor());
create policy "media delete" on storage.objects for delete using (bucket_id in ('media', 'reports') and is_content_editor());

-- CV uploads: anyone can upload, only editors can read.
create policy "cv upload" on storage.objects for insert with check (bucket_id = 'cvs');
create policy "cv read" on storage.objects for select using (bucket_id = 'cvs' and is_content_editor());
