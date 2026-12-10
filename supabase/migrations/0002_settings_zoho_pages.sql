-- Site settings (contact details, socials, home stats), Zoho sync status on leads,
-- and public read of published page overrides.

create table if not exists site_settings (
  id int primary key default 1 check (id = 1),
  data jsonb not null default '{}',
  updated_at timestamptz not null default now()
);
insert into site_settings (id) values (1) on conflict do nothing;

alter table site_settings enable row level security;
create policy settings_public on site_settings for select using (true);
create policy settings_admin on site_settings for update using (is_admin()) with check (is_admin());

alter table leads add column if not exists zoho_status text not null default 'not_configured'
  check (zoho_status in ('synced', 'failed', 'not_configured'));

-- Page overrides are edited by admin/operations; the public site reads published rows.
-- (pages table and its policies were created in 0001.)
create trigger t_settings before update on site_settings for each row execute function touch_updated_at();
