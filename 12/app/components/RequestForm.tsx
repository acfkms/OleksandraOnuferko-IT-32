"use client";
import { useActionState } from "react";
import { submitRequest } from "../actions";
const initialState = {
  success: false,
  message: "",
};
export default function RequestForm() {
  const [state, formAction, pending] = useActionState(
    submitRequest,
    initialState
  );
  return (
    <form action={formAction}>
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Your Email"
        required
      />
      <textarea
        name="task"
        placeholder="Task Description"
        required
      />
      <button type="submit" disabled={pending}>
        {pending ? "Sending..." : "Submit"}
      </button>
      <p>{state.message}</p>
    </form>
  );
}