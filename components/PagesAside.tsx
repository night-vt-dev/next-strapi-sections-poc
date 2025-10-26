import { Key } from "react";

// components/PagesAside.tsx
type PageMeta = { slug: string; title: string };

// components/PagesAside.tsx
async function fetchPages() {
  const base = process.env.NEXT_PUBLIC_CMS_URL!;
  const url = new URL('/api/pages', base);
  url.searchParams.set('fields[0]', 'slug');
  url.searchParams.set('fields[1]', 'title');
  url.searchParams.set('filters[mount][$eq]', 'pages');   // <—
  url.searchParams.set('publicationState', 'live');
  url.searchParams.set('pagination[pageSize]', '1000');
  const headers = process.env.STRAPI_TOKEN ? { Authorization: `Bearer ${process.env.STRAPI_TOKEN}` } : undefined;
  const res = await fetch(url, { headers, cache: 'no-store' });
  if (!res.ok) return [];
  const json = await res.json();
  return (json?.data || []).map((d: any) => ({ slug: d.attributes?.slug, title: d.attributes?.title })).filter((p:any)=>p.slug);
}


export default async function PagesAside() {
  const pages = await fetchPages();

  return (
    <aside style={{ padding: '1rem', border: '1px solid #eee', borderRadius: 12 }}>
      <h3 style={{ marginTop: 0 }}>All Pages</h3>
      {pages.length === 0 ? (
        <p style={{ opacity: 0.7 }}>No pages yet.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {pages.map((p: { slug: Key | null | undefined; title: any; }) => (
            <li key={p.slug} style={{ marginBottom: 8 }}>
              <a href={`/pages/${p.slug}`} style={{ textDecoration: 'none' }}>
                {p.title || p.slug}
              </a>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
