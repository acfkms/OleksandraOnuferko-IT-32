import Link from 'next/link';
import './globals.css';
export const metadata = {
title: 'Техмагаз',
description: 'мАгазин зроблений з Next.js',
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
return (
<html lang="uk">
<body>
<header style={{
backgroundColor: '#2c3e50',
color: 'white',
padding: '16px 24px',
}}>
<h1 style={{ margin: '0 0 8px 0' }}>Техмагаз</h1>
      <nav style={{ display: 'flex', gap: '16px' }}>
        <Link href="/" style={{ color: 'white' }}>Головна</Link>
        <Link href="/catalog" style={{ color: 'white' }}>Каталог</Link>
        <Link href="/catalog/smartphones" style={{ color: 'white' }}>Телефони</Link>
        <Link href="/catalog/laptops" style={{ color: 'white' }}>Ноутбуки</Link>
        <Link href="/contacts" style={{ color: 'white' }}>Контакти</Link>
      </nav>
    </header>
    <main style={{ padding: '24px', maxWidth: '900px', margin: '0 auto' }}>
      {children}
    </main>
    <footer style={{
      backgroundColor: '#464B71',
      color: '#F2F2ED',
      textAlign: 'center',
      padding: '16px',
      marginTop: '40px',
    }}>
      <p style={{ margin: 0 }}>&copy; 2026 Техмагаз. Всі права не захищені.</p>
    </footer>
  </body>
</html>
);
}