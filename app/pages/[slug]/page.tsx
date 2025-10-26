// app/pages/[slug]/page.tsx
import SectionsRenderer from '@/components/SectionsRenderer';
import { getPageBySlug, getAllPagesSlugs } from '@/lib/strapi';
import { notFound, redirect } from 'next/navigation';

export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await getAllPagesSlugs();
  return slugs.map(slug => ({ slug }));
}

export default async function Page({ params }: { params: { slug: string } }) {
  if (!params.slug) notFound();
  const page = await getPageBySlug(params.slug);
  if (!page) notFound();
  if (page.mount !== 'pages') {
    return redirect(`/${params.slug}`);
  }
  return <article><SectionsRenderer sections={page.sections || []} /></article>;
}
