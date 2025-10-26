import { marked } from 'marked';

export type Section = {
  __component: 'blocks.section';
  title: string;
  subtitle?: string;
  content?: string; // plain text or markdown
  illustration?: string;
};

export default function SectionsRenderer({ sections }: { sections: Section[] }) {
  if (!sections?.length) return null;
  console.log(sections)
  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      {sections.map((s, i) => (
        <section key={i} style={{ padding: '1rem', border: '1px solid #e5e5e5', borderRadius: 12 }}>
          <h2 style={{ margin: '0 0 .25rem 0' }}>{s.title}</h2>
          {s.subtitle && <p style={{ margin: '0 0 .75rem 0', opacity: .8 }}>{s.subtitle}</p>}
          {s.content && (
            <div dangerouslySetInnerHTML={{ __html: marked.parse(s.content || '') as string }} />
          )}
          {s.illustration && <img src={s.illustration} />}
        </section>
      ))}
    </div>
  );
}
