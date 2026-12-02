"use server";
import { z } from "zod";
const schema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email"),
  topic: z.enum(["Textbook", "Reference", "Fiction"], {
    message: "Please choose a book type",
  }),
  details: z
    .string()
    .trim()
    .min(5, "Book title must be at least 5 characters"),
});
export type FormState = {
  success: boolean;
  message: string;
  errors: {
    fullName?: string[];
    email?: string[];
    topic?: string[];
    details?: string[];
  };
};
export async function submitRequest(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const result = schema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    topic: formData.get("topic"),
    details: formData.get("details"),
  });
  if (!result.success) {
    return {
      success: false,
      message: "Please fix the errors in the form",
      errors: z.flattenError(result.error).fieldErrors,
    };
  }
  return {
    success: true,
    message: "Book request verified!",
    errors: {},
  };
}