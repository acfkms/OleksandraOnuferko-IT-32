import Link from 'next/link';
export default function HomePage() {
return (
<div>
<h2>Привітикиииирииир аровмстигумовимдуша</h2>
<p>
Тут можете помилуватись нашим товаром.
</p>
  <Link href="/catalog">
    <button>До каталогу</button>
  </Link>
</div>
);
}