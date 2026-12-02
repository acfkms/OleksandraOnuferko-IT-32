"use client";
import { useState } from "react";
export default function Filter({ tasks }: { tasks: any[] }) {
  const [status, setStatus] = useState("all");
  const filteredTasks = tasks.filter((task) => {
    if (status === "completed") return task.completed;
    if (status === "pending") return !task.completed;
    return true;
  });
  return (
    <div>
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="all">All Tasks</option>
        <option value="completed">Completed</option>
        <option value="pending">Pending</option>
      </select>
      <ul>
        {filteredTasks.map((task) => (
          <li key={task.id}>
            {task.title} - {task.completed ? "Completed" : "Pending"}
          </li>
        ))}
      </ul>
    </div>
  );
}