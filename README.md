# Amine Ben Naceur — Fitness & Sports Performance Portfolio

Bilingual (English / Arabic RTL) portfolio for **Amine Ben Naceur — Physical Trainer | Personal Trainer | Fitness Coach**, with a Supabase-backed admin CMS at `/admin`.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · Motion · React Router · Lucide · Supabase (Postgres, Auth, Storage, RLS) · Netlify.

```
src/
  sections/        public page sections (Hero, About, Services, Experience, Certifications, Skills, Gallery, Contact, Footer, MobileDock…)
  pages/Home.tsx   public single page
  pages/admin/     CMS: auth gate, layout, generic CRUD, settings editor, inbox, account
  pages/admin/schema.ts   ← every editable field of every section is declared here
  components/      shared UI (Logo, Img, Reveal, Counter, Magnetic, Loader…)
  hooks/           data loading (usePortfolio) and active-section tracking
  i18n/            UI strings (en/ar), language context, RTL
  lib/             Supabase client, storage upload/cleanup, contact validation
scripts/defaults.mjs     CV content (en + ar) — source for the seed and the offline fallback
supabase/migrations/     schema + RLS + storage
supabase/seed.sql        generated: `npm run seed`
```

## 1. Local setup

```bash
npm install
cp .env.example .env.local      # then paste your publishable key
npm run dev
```

| Variable | Value |
|---|---|
| `VITE_SUPABASE_URL` | `https://rnixbftodxexqxwsfygm.supabase.co` |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase → Project Settings → API Keys → **publishable** key (`sb_publishable_…`) |

Never use the `service_role` / secret key in this app. Without the variables (or if Supabase is unreachable) the public site still renders the bundled CV content; the contact form and admin need Supabase.

Scripts: `npm run build` · `npm run lint` · `npm test` · `npm run seed` (regenerates `supabase/seed.sql` + `src/content/defaults.json` from `scripts/defaults.mjs`).

## 2. Database (run once)

In the Supabase dashboard → **SQL Editor**, run in order:

1. `supabase/migrations/20261223000000_init.sql` — tables, triggers, indexes, RLS policies, `portfolio-media` storage bucket and its policies.
2. `supabase/seed.sql` — verified CV content (only fills empty tables, safe to re-run).

(Or with the Supabase CLI: `supabase link --project-ref rnixbftodxexqxwsfygm && supabase db push`, then run the seed.)

**Tables:** `admin_users`, `site_settings` (hero, about, stats, contact, seo, general, gallery blocks), `services`, `experiences`, `certifications`, `skills`, `personal_skills`, `languages`, `gallery_items`, `social_links`, `contact_messages`.
Translated fields are JSONB `{"en": "...", "ar": "..."}` — adding French later means adding an `fr` key and a UI dictionary.

**Security model**
- RLS on every table. Visitors can read only `is_published = true` rows and site settings.
- Visitors can only **insert** contact messages (validated by check constraints; max 5/hour per email, 30/10 min overall). They cannot read them.
- All writes require `public.is_admin()`, a `security definer` function that checks `admin_users` for `auth.uid()`. Hiding admin buttons is not the protection — the database is.
- Storage bucket `portfolio-media` is public-read by URL; list / upload / update / delete are admin-only. Limits: 50 MB, images / PDF / MP4 / WebM.

## 3. Create the first administrator

1. Supabase → **Authentication → Users → Add user → Create new user**: enter email + a strong password, tick *Auto Confirm User*.
2. Supabase → Authentication → **Sign In / Providers**: turn **off** “Allow new users to sign up” (no public registration).
3. SQL Editor:
   ```sql
   insert into public.admin_users (user_id, email)
   select id, email from auth.users where email = 'admin@example.com';
   ```
4. Authentication → **URL Configuration**: Site URL `https://ivar-portfilio.netlify.app`, and add redirect URLs `https://ivar-portfilio.netlify.app/admin/reset` and `http://localhost:5173/admin/reset` (password recovery).

To remove an admin: `delete from public.admin_users where email = '…';`

## 4. Using the admin (`/admin`)

Sign in at `https://ivar-portfilio.netlify.app/admin`. Works on phones (drawer menu, full-screen editors, bottom-sheet confirmations).

- **Hero / About / Statistics / Contact Information / SEO / Site Settings** — edit text in English and Arabic side by side, replace images (upload from the phone gallery or paste a URL), toggle the Oman/GCC career line.
- **Coaching Services, Experience, Certifications, Skills, Personal Skills, Languages, Gallery, Social Links** — add, edit, delete (with confirmation), publish / unpublish, reorder with ↑ ↓, search and filter drafts.
- **Certifications** accept an image and/or PDF; the public card shows “View certificate”. Group `additional` keeps non-fitness qualifications (Italian A2) separate.
- **Gallery** accepts image uploads, MP4/WebM uploads, or YouTube/Vimeo/.mp4 links, with category, caption and alt text in both languages.
- **Contact Messages** — search, filter (inbox / unread / read / archived), read, mark read/unread, archive, delete, reply by email.
- **Preview drafts** opens `/?preview=1`, which shows unpublished items to a signed-in admin only.

Uploaded images are resized to ≤2000 px and converted to WebP in the browser. Replaced or deleted files are removed from Storage.

## 5. Deploy (GitHub → Netlify)

`netlify.toml` sets build `npm run build`, publish `dist`, SPA fallback (so `/admin/*` works) and security headers.

1. Netlify → **Add new project → Import from Git → GitHub → `makram-rhouma/ivar`**, branch `main`. Build settings are read from `netlify.toml`.
2. **Site configuration → Environment variables**: add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`, then trigger a deploy.
3. **Domain management**: set the site name to `ivar-portfilio` → `https://ivar-portfilio.netlify.app`.

Every push to `main` redeploys automatically.

## 6. Content notes

- All initial content comes from the CV (`scripts/defaults.mjs`). No testimonials, client numbers, results or extra qualifications were added.
- The photos are **illustrative** Unsplash images (free licence), not photos of Amine; the gallery subtitle says so. Replace them from the admin with Amine’s own photos.
- The Oman / GCC line says Amine is *open to* opportunities there; it does not claim he works in Oman. Edit or hide it under **Hero**.
