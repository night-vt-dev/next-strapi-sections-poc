const BASE = process.env.NEXT_PUBLIC_CMS_URL as string;
const HD =
  process.env.STRAPI_TOKEN
    ? { Authorization: `Bearer ${process.env.STRAPI_TOKEN}` }
    : undefined;


export async function getPageBySlug(slug: string) {
  const url = new URL('/api/pages', BASE);
  url.searchParams.set('filters[slug][$eq]', slug);
  url.searchParams.set('publicationState', 'live');
  url.searchParams.set('populate', 'sections');
  url.searchParams.set('fields[0]', 'slug');
  url.searchParams.set('fields[1]', 'mount');
  const res = await fetch(url, { headers: HD, next: { revalidate: 60 } });
  if (!res.ok) return null;
  return res.json().then(j => j?.data?.[0]?.attributes ?? null);
}

export async function getAllRootSlugs(): Promise<string[]> {
  const url = new URL('/api/pages', BASE);
  url.searchParams.set('fields[0]', 'slug');
  url.searchParams.set('filters[mount][$eq]', 'root');
  url.searchParams.set('publicationState', 'live');
  url.searchParams.set('pagination[pageSize]', '1000');
  const res = await fetch(url, { headers: HD, cache: 'no-store' });
  if (!res.ok) return [];
  const j = await res.json();
  return (j?.data || []).map((d: any) => d.attributes?.slug).filter(Boolean);
}

export async function getAllPagesSlugs(): Promise<string[]> {
  const url = new URL('/api/pages', BASE);
  url.searchParams.set('fields[0]', 'slug');
  url.searchParams.set('filters[mount][$eq]', 'pages');
  url.searchParams.set('publicationState', 'live');
  url.searchParams.set('pagination[pageSize]', '1000');
  const res = await fetch(url, { headers: HD, cache: 'no-store' });
  if (!res.ok) return [];
  const j = await res.json();
  return (j?.data || []).map((d: any) => d.attributes?.slug).filter(Boolean);
}
