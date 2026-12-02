async function getLaptops() {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return [
    { id: 1, name: 'MacBook Pro 14"', price: 2000 },
    { id: 2, name: 'Dell XPS 13', price: 1500 },
    { id: 3, name: 'Lenovo ThinkPad X1', price: 1700 },
  ];
}
export default async function LaptopsPage() {
  const laptops = await getLaptops();
  return (
    <div>
      <h2>Ноутбуки</h2>
      <ul>
        {laptops.map((laptop) => (
          <li key={laptop.id}>
            <strong>{laptop.name}</strong> — ${laptop.price}
          </li>
        ))}
      </ul>
    </div>
  );
}