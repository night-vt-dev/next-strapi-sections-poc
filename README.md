# Next.js + Strapi Sections (PoC)

Renders Strapi `page` entries with a `sections` dynamic zone of `blocks.section` (title, subtitle, content).

## Configure Strapi
- Create component: `src/components/blocks/section.json` with fields `title`, `subtitle`, `content`.
- In `Page` CT, add a dynamic zone field `sections` with component `blocks.section` (optionally min/max 3).
- Rebuild Strapi and create a page (e.g., slug `about`).

## Configure this frontend
1) Copy `.env.example` to `.env.local` and set:
```
NEXT_PUBLIC_CMS_URL=https://cms.example.com
REVALIDATE_SECRET=your-shared-secret
```
2) Install & run:
```
npm install
npm run dev
```
3) Visit `/about` after you create that page in Strapi.

## On-demand ISR
POST `/api/revalidate?secret=REVALIDATE_SECRET` with optional JSON `{ "slug": "about" }`.
