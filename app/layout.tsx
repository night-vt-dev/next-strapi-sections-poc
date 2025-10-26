import './globals.css';
import type { ReactNode } from 'react';
import Link from 'next/link';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header style={{padding:'1rem', borderBottom:'1px solid #eee'}}>
          <nav style={{display:'flex', gap:12}}>
            <Link href="/">Home</Link>
            <Link href="/about">About (example slug)</Link>
          </nav>
        </header>
        <main style={{maxWidth:900, margin:'0 auto', padding:'2rem'}}>{children}</main>
      </body>
    </html>
  );
}
