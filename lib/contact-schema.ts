import { z } from "zod"

export const topics = ["demo", "partnership", "question"] as const
export type Topic = (typeof topics)[number]

// Error messages are dictionary keys, rendered via t.contact.errors[key] — keeps one schema bilingual.
export type ErrorKey = "required" | "email" | "tooLong" | "messageShort" | "messageLong" | "privacy"

const contactSchema = z.object({
  name: z.string({ error: "required" }).trim().min(2, "required").max(100, "tooLong"),
  email: z.string({ error: "required" }).trim().min(1, "required").pipe(z.email("email")),
  company: z.string({ error: "tooLong" }).trim().max(120, "tooLong").optional(),
  topic: z.enum(topics, { error: "required" }),
  message: z.string({ error: "required" }).trim().min(10, "messageShort").max(2000, "messageLong"),
  privacy: z.literal(true, { error: "privacy" }),
})

export type ContactInput = z.infer<typeof contactSchema>
export type ContactField = keyof ContactInput
export type FieldErrors = Partial<Record<ContactField, ErrorKey>>

export type ContactResponse = { ok: true } | { ok: false; errors?: FieldErrors }

/** Shared by the form (client) and the API route (server). */
export function validateContact(
  data: unknown
): { ok: true; data: ContactInput } | { ok: false; errors: FieldErrors } {
  const result = contactSchema.safeParse(data)
  if (result.success) return { ok: true, data: result.data }
  const errors: FieldErrors = {}
  for (const issue of result.error.issues) {
    const field = issue.path[0] as ContactField
    errors[field] ??= issue.message as ErrorKey
  }
  return { ok: false, errors }
}
