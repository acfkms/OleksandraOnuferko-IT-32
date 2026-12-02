import Link from 'next/link';
export default function CatalogLayout({ children }: { children: React.ReactNode }) {
return (
<div>
<nav style={{
backgroundColor: '#F2F2ED',
padding: '12px 16px',
borderRadius: '6px',
marginBottom: '20px',
display: 'flex',
gap: '16px',
}}>
<Link href="/catalog">Всі продукти</Link>
<Link href="/catalog/smartphones">Телефон</Link>
<Link href="/catalog/laptops">Ноутбук</Link>
</nav>
  {children}
</div>
);
}