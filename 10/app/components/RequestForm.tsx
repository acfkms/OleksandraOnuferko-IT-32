"use client";
import { useActionState } from "react";
import { submitRequest, type FormState } from "../actions";
const initialState: FormState = {
success: false,
message: "",
errors: {},
};
export default function RequestForm() {
const [state, formAction, isPending] = useActionState(
submitRequest,
initialState
);
return (
<form action={formAction} noValidate style={{ maxWidth: "480px" }}>
<div style={{ marginBottom: "12px" }}>
<label htmlFor="fullName" style={{ display: "block", fontWeight: "bold" }}>
Reader name:
</label>
<input
id="fullName"
name="fullName"
type="text"
style={{ width: "100%", padding: "6px" }}
/>
{state.errors.fullName && (
<p style={{ color: "red", margin: "4px 0 0" }}>
{state.errors.fullName[0]}
</p>
)}
</div>
  <div style={{ marginBottom: "12px" }}>
    <label htmlFor="email" style={{ display: "block", fontWeight: "bold" }}>
      Email:
    </label>
    <input
      id="email"
      name="email"
      type="email"
      style={{ width: "100%", padding: "6px" }}
    />
    {state.errors.email && (
      <p style={{ color: "red", margin: "4px 0 0" }}>
        {state.errors.email[0]}
      </p>
    )}
  </div>
  <div style={{ marginBottom: "12px" }}>
    <label htmlFor="topic" style={{ display: "block", fontWeight: "bold" }}>
      Book type:
    </label>
    <select
      id="topic"
      name="topic"
      defaultValue=""
      style={{ width: "100%", padding: "6px" }}
    >
      <option value="" disabled>
        -- Select a type --
      </option>
      <option value="Textbook">Textbook</option>
      <option value="Reference">Reference</option>
      <option value="Fiction">Fiction</option>
    </select>
    {state.errors.topic && (
      <p style={{ color: "red", margin: "4px 0 0" }}>
        {state.errors.topic[0]}
      </p>
    )}
  </div>
  <div style={{ marginBottom: "12px" }}>
    <label htmlFor="details" style={{ display: "block", fontWeight: "bold" }}>
      Book title:
    </label>
    <textarea
      id="details"
      name="details"
      rows={4}
      style={{ width: "100%", padding: "6px" }}
    ></textarea>
    {state.errors.details && (
      <p style={{ color: "red", margin: "4px 0 0" }}>
        {state.errors.details[0]}
      </p>
    )}
  </div>
  <button
    type="submit"
    disabled={isPending}
    style={{
      padding: "8px 18px",
      backgroundColor: isPending ? "#95a5a6" : "#3498db",
      color: "white",
      border: "none",
      borderRadius: "4px",
      cursor: isPending ? "not-allowed" : "pointer",
    }}
  >
    {isPending ? "Submitting..." : "Submit Request"}
  </button>
  <p
    aria-live="polite"
    style={{
      marginTop: "12px",
      color: state.success ? "green" : "red",
      fontWeight: "bold",
    }}
  >
    {state.message}
  </p>
</form>
);
}