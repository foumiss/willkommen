# Willkommen Travel Magazine

Travel-style editorial site inspired by the layout rhythm of travel.gr and seeded with topics visible on the supplied Willkommen source site.

## What is included

- Magazine-style homepage
- Article detail pages
- Admin page at `/admin`
- Built-in starter posts
- Optional Supabase connection for publishing new posts after deployment on Vercel

## Local run

```bash
npm install
npm run dev
```

## Deploy to Vercel

1. Upload this project to GitHub.
2. Import the repo into Vercel.
3. Deploy.

## To publish new topics without touching code

Create a Supabase project and add these environment variables in Vercel:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Then run this SQL in Supabase:

```sql
create table if not exists posts (
  id bigint generated always as identity primary key,
  slug text unique not null,
  title text not null,
  category text not null,
  location text not null,
  excerpt text not null,
  content text not null,
  image text not null,
  featured boolean default false,
  published_at date default now()
);

alter table posts enable row level security;

create policy "Public can read posts"
on posts for select
using (true);

create policy "Public can insert posts"
on posts for insert
with check (true);
```

After that, open `/admin` and publish articles.

## Important note

Without Supabase, the site still works, but new content is added by editing:

- `lib/sample-posts.ts`

Then redeploy to Vercel.
