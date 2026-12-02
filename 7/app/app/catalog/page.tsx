import Link from 'next/link';
export default function CatalogPage() {
return (
<div>
<h2>Каталог продуктів</h2>
<p>Вибери категорію:</p>
  <ul>
    <li>
      <Link href="/catalog/smartphones">Телефон</Link>
    </li>
    <li>
      <Link href="/catalog/laptops">Ноутбук</Link>
    </li>
  </ul>
</div>
);
}