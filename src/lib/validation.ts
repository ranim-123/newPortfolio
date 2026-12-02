import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Your name needs at least 2 characters.")
    .max(80, "Your name is a little too long."),
  email: z
    .string()
    .trim()
    .min(1, "An email address is required.")
    .max(160, "That email address is too long.")
    .email("That email address does not look valid."),
  message: z
    .string()
    .trim()
    .min(10, "Tell me a little more — at least 10 characters.")
    .max(2000, "Keep the message under 2,000 characters."),
  website: z.string().max(0, "Spam check failed.").optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactField = "name" | "email" | "message";

export function getFieldErrors(
  error: z.ZodError<ContactInput>,
): Partial<Record<ContactField, string>> {
  const errors: Partial<Record<ContactField, string>> = {};
  for (const issue of error.issues) {
    const field = issue.path[0];
    if (
      (field === "name" || field === "email" || field === "message") &&
      !errors[field]
    ) {
      errors[field] = issue.message;
    }
  }
  return errors;
}
