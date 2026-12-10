# Momentum Healthcare website

Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS 4 · Supabase

## Run locally
```bash
cp .env.example .env.local   # add Supabase keys
npm install
npm run dev
```

## Supabase setup
1. Create a project, then run `supabase/migrations/0001_init.sql` in the SQL editor (or `supabase db push`).
2. Invite the first staff user in Auth, then insert their row:
   `insert into staff (id, full_name, role) values ('<auth user id>', 'Name', 'admin');`
3. Roles: **admin** (everything), **operations** (pages, blog, projects, reports, careers, media), **sales** (leads).
4. Storage buckets `media`, `reports` (public) and `cvs` (private) are created by the migration.

## Structure
- `src/app/(site)` – public website (36 pages from the Figma hi-fi + mobile designs)
- `src/app/admin` – CMS (login done; dashboard, editors and leads next)
- `src/lib/site.ts` – navigation, services, products (single source of truth)
- `src/lib/pages.ts` – hero copy per route, used for metadata and the sitemap
- `src/lib/content.ts` – cached Supabase reads with placeholders until content is published
- `src/app/actions.ts` – newsletter / contact / demo submissions → Supabase `leads` + optional Zoho webhook

## SEO and AI crawlers
Server-rendered HTML, per-page metadata, `sitemap.xml`, `robots.txt` (AI crawlers allowed, `/admin` blocked),
`/llms.txt`, and JSON-LD (Organization, SoftwareApplication on product pages).

## Integrations
- **Chat**: Zoho SalesIQ — set `NEXT_PUBLIC_ZOHO_SALESIQ_WIDGET_CODE`
- **Booking**: custom Calendly — set `NEXT_PUBLIC_CALENDLY_URL`
- **Marketing**: Zoho Marketing Plus — set `ZOHO_WEBHOOK_URL` to forward form submissions

## Assets to replace
- `public/ndpr-audit-2025.png` — the NDPR Audit badge (placeholder in the repo)
- Image placeholders (hero, client logos, team, projects) — upload through the CMS media library
