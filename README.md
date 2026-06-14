# MD Viewer

A quick Markdown sharing app built with Next.js, Prisma, and Supabase Postgres.

## Setup

1. Create a Supabase project.
2. Copy `.env.example` to `.env` and replace `DATABASE_URL` with the Supabase pooled Postgres connection string.
3. Generate Prisma Client:

```bash
bun run prisma:generate
```

4. Apply the database migration:

```bash
bun run prisma:migrate
```

5. Start the app:

```bash
bun run dev
```

Open `http://localhost:3000`, paste Markdown, optionally set a slug, and publish. Public pages are served at `/m/[slug]`.
