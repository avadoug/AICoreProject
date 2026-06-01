# AI Core Platform

A production-minded Next.js + Supabase music platform for AI Core: public radio, track library, free MP3 downloads, admin upload, cover art, analytics counters, donation links, and a dark cinematic machine-label identity.

## Stack

- Next.js App Router, React, TypeScript
- Tailwind CSS
- Supabase Auth, Postgres, Row Level Security, Storage
- Client-side audio engine with random radio queue
- Protected admin dashboard and upload flow

Official docs used as implementation anchors: Next.js App Router supports layouts, pages, server/client components, and navigation; Next.js Server Actions handle form submissions on the server; Supabase recommends `@supabase/ssr` for cookie-based SSR clients; Supabase Storage handles files with access policies.

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Supabase Setup

1. Create a Supabase project.
2. Open the SQL editor and run `supabase/schema.sql`.
3. In Supabase Auth, create your admin user.
4. Insert that user ID into `admin_users`:

```sql
insert into public.admin_users(user_id) values ('YOUR_AUTH_USER_UUID');
```

5. Add env vars from `.env.example` to `.env.local` and to Vercel.

## Uploading tracks

Go to `/admin/login`, sign in, then `/admin/upload`.

Uploads are real:

- MP3 goes to the `ai-core-mp3` public bucket.
- Cover art goes to the `ai-core-covers` public bucket.
- Metadata goes to `tracks`.
- Public pages read from Supabase.
- Play/download counters call API routes using service role RPC functions.

## Donation links

Set any of these env vars. Empty ones are hidden:

- `NEXT_PUBLIC_PAYPAL_URL`
- `NEXT_PUBLIC_CASHAPP_URL`
- `NEXT_PUBLIC_KOFI_URL`
- `NEXT_PUBLIC_PATREON_URL`
- `NEXT_PUBLIC_BUYMEACOFFEE_URL`

## Deploy to Vercel

1. Push this project to GitHub.
2. Import the repo into Vercel.
3. Add all environment variables.
4. Deploy.

## Quality check

- Radio plays from real `tracks.mp3_url` values.
- Skip selects a random track and avoids repeating the current track when possible.
- Ended tracks automatically jump to the next random transmission.
- Admin routes require a logged-in user listed in `admin_users`.
- Upload writes to real Supabase Storage and Postgres.
- Downloads use direct MP3 links and increment counters.
- Empty states appear before your first upload.
- Mobile layout collapses into stacked panels with the global radio pinned at bottom.

## Future upgrades

- Signed upload URLs for very large files.
- Waveform extraction and cached waveform JSON.
- AI cover art generation API.
- Supporter wall.
- Track collections, albums, and mixtapes.
- Discord community embed for GBS / AI Core listeners.
- Static Open Graph cover generation per track.
