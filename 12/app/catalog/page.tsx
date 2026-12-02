import Filter from "../components/Filter";
async function getTasks() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/todos",
    { cache: "no-store" }
  );
  if (!response.ok) {
    throw new Error("Failed to load tasks");
  }
  return response.json();
}
export default async function Catalog() {
  const tasks = await getTasks();
  return (
    <div>
      <h1>Task Catalog</h1>
      <Filter tasks={tasks} />
    </div>
  );
}