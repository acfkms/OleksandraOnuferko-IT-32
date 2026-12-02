import ErrorButton from '../../../components/ErrorButton';
async function getSmartphones() {
await new Promise((resolve) => setTimeout(resolve, 2000));
return [
{ id: 1, name: 'iPhone 15', price: 1000 },
{ id: 2, name: 'Samsung Galaxy S24', price: 900 },
{ id: 3, name: 'Google Pixel 8', price: 700 },
];
}
export default async function SmartphonesPage() {
const phones = await getSmartphones();
return (
<div>
<h2>Телефони</h2>
  <ul>
    {phones.map((phone) => (
      <li key={phone.id}>
        <strong>{phone.name}</strong> — ${phone.price}
      </li>
    ))}
  </ul>
  <ErrorButton />
</div>
);
}