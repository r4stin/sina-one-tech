import { mkdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { validateContact, type ContactInput, type ContactResponse } from "@/lib/contact-schema"
import type { Locale } from "@/lib/content"

interface ContactSubmission extends ContactInput {
  id: string
  receivedAt: string
  locale: Locale
}

const FILE = path.join(process.cwd(), "data", "submissions.json")

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json({ ok: false } satisfies ContactResponse, { status: 400 })
  }

  // Never trust the client: same schema as the form.
  const result = validateContact(body)
  if (!result.ok) return Response.json({ ok: false, errors: result.errors } satisfies ContactResponse, { status: 400 })

  const locale: Locale = (body as { locale?: unknown }).locale === "it" ? "it" : "en"
  const submission: ContactSubmission = {
    id: crypto.randomUUID(),
    receivedAt: new Date().toISOString(),
    locale,
    ...result.data,
  }

  try {
    // ponytail: read-modify-write on a JSON file, fine for a demo; use a database for concurrent traffic.
    await mkdir(path.dirname(FILE), { recursive: true })
    const existing = await readFile(FILE, "utf8")
      .then((text) => JSON.parse(text) as ContactSubmission[])
      .catch(() => [])
    await writeFile(FILE, JSON.stringify([...existing, submission], null, 2))
    console.log("[contact] new submission:", submission)
    return Response.json({ ok: true } satisfies ContactResponse, { status: 201 })
  } catch (error) {
    console.error("[contact] could not save submission:", error)
    return Response.json({ ok: false } satisfies ContactResponse, { status: 500 })
  }
}
