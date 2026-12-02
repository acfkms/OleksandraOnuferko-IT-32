"use server";
export async function submitRequest(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const task = formData.get("task") as string;
  if (!name.trim() || !email.trim() || !task.trim()) {
    return { success: false, message: "All fields are required." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, message: "Invalid email address." };
  }
  return {
    success: true,
    message: "Task submitted successfully!",
  };
}