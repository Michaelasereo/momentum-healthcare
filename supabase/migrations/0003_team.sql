-- Team members shown on /about/team and the About page, managed in CMS → Team.
-- Safe to run more than once.

create table if not exists team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,
  photo_path text,
  photo_alt text,
  linkedin text,
  sort_order int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table team_members enable row level security;

drop policy if exists team_public on team_members;
create policy team_public on team_members for select using (published or is_content_editor());

drop policy if exists team_edit on team_members;
create policy team_edit on team_members for all using (is_content_editor()) with check (is_content_editor());

drop trigger if exists t_team on team_members;
create trigger t_team before update on team_members for each row execute function touch_updated_at();
