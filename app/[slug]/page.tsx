// app/[slug]/page.tsx
import SectionsRenderer from '@/components/SectionsRenderer';
import { getPageBySlug, getAllRootSlugs } from '@/lib/strapi';
import { notFound, redirect } from 'next/navigation';

export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await getAllRootSlugs();
  return slugs.map(slug => ({ slug }));
}

export default async function Page({ params }: { params: { slug: string } }) {
  if (!params.slug || params.slug === 'favicon.ico') notFound();
  const page = await getPageBySlug(params.slug);
  if (!page) notFound();
  if (page.mount !== 'root') {
    // If someone hits the wrong URL, bounce to the canonical location
    return redirect(`/pages/${params.slug}`);
  }
  return <article><SectionsRenderer sections={page.sections || []} /></article>;
}
