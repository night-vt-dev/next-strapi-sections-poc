import PagesAside from "@/components/PagesAside";

export default function Home() {
  return (
    <section>
      <div>
        <h1>Next.js + Strapi Sections (PoC)</h1>
        <p>This frontend expects a Strapi <code>page</code> with a <code>sections</code> dynamic zone of <code>blocks.section</code>.</p>
        <p>Try visiting <a href="/about">/about</a> after you create a page with slug <code>about</code>.</p>
      </div>
      <PagesAside />
    </section>
  );
}
