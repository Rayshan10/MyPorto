# MyPorto

Personal portfolio of **Rayshan Gani Putra** — fullstack web developer based in Bandung, Indonesia.

Built as a real fullstack application: the public site and the admin dashboard share one codebase, one database, and one deployment.

**Live site:** [myporto-blue-tau.vercel.app](https://myporto-blue-tau.vercel.app)

## Stack

- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS v4** + shadcn/ui (Radix UI)
- **Supabase** — Postgres, Auth, Storage
- **Zod** for validation with React Server Actions
- **Resend** for contact email notifications
- **Motion** for animations
- **Vercel** for deployment

## Features

**Public**

- Hero, about, experience timeline, projects, skills, certifications, contact
- Project detail pages with problem / solution / outcome breakdown and screenshot slider
- Certification carousel with swipe, autoplay, lightbox, and credential IDs
- Contact form with validation, spam honeypot, and rate limiting
- Dark theme, fully responsive down to 320px
- SEO metadata, Open Graph / Twitter image, sitemap, JSON-LD

**Admin (`/admin`, protected)**

- CRUD for projects, experiences, skills, certifications, and profile
- Image, certificate, profile photo, and CV upload to Supabase Storage
- Images compressed in the browser before upload (WebP, max 2000px)
- Publish / feature toggles and manual ordering
- Inbox for contact messages

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

### Environment variables

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL="Portofolio <onboarding@resend.dev>"
NEXT_PUBLIC_SITE_URL=http://localhost:3000
IP_HASH_SECRET=
```

### Contact email notifications

1. Create a [Resend](https://resend.com) account using the same email address that should receive the notifications.
2. Create an API key and put it in `RESEND_API_KEY`, then restart the dev server.
3. `CONTACT_TO_EMAIL` holds the recipient(s), comma separated. `CONTACT_FROM_EMAIL` holds the sender.
4. Replies from the inbox go straight to the visitor because every notification sets `replyTo` to the sender's address.

With the default `onboarding@resend.dev` sender, Resend only delivers to the address that owns the account. Verify a domain and point `CONTACT_FROM_EMAIL` at it to send from your own domain.

### Project screenshots

Each project has a cover (`thumbnail_url`) and a gallery (`gallery`). To load a folder of screenshots at once:

```bash
node scripts/upload-project-images.mjs "<folder berisi Foto-*>"
```

The script maps `Foto-<Nama>` folders to project slugs, uses `sampul.png` as the cover, splits very tall desktop captures into 16:9 tiles, converts everything to WebP, uploads to `portfolio/projects/<slug>/`, and updates the row. When `sampul.png` is a copy of a numbered screenshot, the numbered file becomes the cover so the detail slider stays in numeric order. It is safe to re-run; unused files are removed.

### Database

1. Create a Supabase project and put its URL, anon/publishable key, and service-role/secret key in `.env.local`.
2. Run every migration in `supabase/migrations/` **in order** (`0001_init.sql` through `0006_certification_details.sql`) in the SQL editor. `0001` creates the tables, indexes, RLS policies, and the public `portfolio` storage bucket; the rest add project metrics, experience documentation, and certification details.
3. Run `supabase/seed.sql` to load the starter content (profile, 8 projects, experience, skills, certifications). It is idempotent, so it is safe to re-run.
4. Create the admin user in Supabase Auth. Public signup is disabled, so add the account from the dashboard.

### Deploy to Vercel

The production site is deployed on Vercel and connected to this GitHub repository, so every push to `main` triggers a production deployment.

Setting it up from scratch:

1. Push the repository to GitHub and import it in Vercel (framework preset: Next.js).
2. Add every variable from the list above in **Project → Settings → Environment Variables**. Set `NEXT_PUBLIC_SITE_URL` to the production domain (for example `https://rayshan.dev`) so canonical URLs, Open Graph, sitemap, and robots point to the right place.
3. Deploy. Uploads go to the same Supabase project and are served through the public `portfolio` bucket, so no extra storage configuration is needed.
4. After the first deploy, test the contact form, admin login, and one image/CV upload on the preview URL before promoting it to production.

Images are compressed in the browser before upload and the server accepts up to 4 MB per file, staying below Vercel's 4.5 MB request limit.

### Maintenance scripts

| Command | Description |
| --- | --- |
| `node scripts/upload-project-images.mjs "<folder>"` | Upload project covers + galleries from screenshot folders |
| `node scripts/upload-experience-photos.mjs "<folder>"` | Upload experience documentation photos |
| `node scripts/upload-certificate-photos.mjs "<folder>"` | Upload certificate photos to Storage |
| `node scripts/reorder-experience-photos.mjs` | Normalize experience photo ordering in the database |

All scripts read Supabase credentials from `.env.local` and are safe to re-run.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run lint` | Lint the codebase |

## Structure

```
app/          routes (public + admin)
components/   sections, shared UI, admin UI, shadcn primitives
lib/          Supabase clients, server actions, validation, email
supabase/     SQL migrations
types/        generated database types
```

## License

MIT
