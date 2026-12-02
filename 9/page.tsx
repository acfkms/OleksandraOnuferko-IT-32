type Todo = {
userId: number;
id: number;
title: string;
completed: boolean;
};
export default async function TodosPage() {
const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=10', {
cache: 'no-store',
});
if (!res.ok) {
throw new Error('Failed to load todos');
}
const todos: Todo[] = await res.json();
return (
<main style={{ maxWidth: '700px', margin: '0 auto', padding: '24px' }}>
<h1>Todos</h1>
  <ul style={{ listStyle: 'none', padding: 0 }}>
    {todos.map((todo) => (
      <li
        key={todo.id}
        style={{
          border: '1px solid #ddd',
          borderRadius: '6px',
          padding: '12px 16px',
          marginBottom: '10px',
          backgroundColor: '#fff',
        }}
      >
        <strong>{todo.title}</strong>
        <p
          style={{
            margin: '6px 0 0',
            color: todo.completed ? 'green' : 'red',
            fontWeight: 'bold',
          }}
        >
          {todo.completed ? 'Completed' : 'Not completed'}
        </p>
      </li>
    ))}
  </ul>
</main>
);
}