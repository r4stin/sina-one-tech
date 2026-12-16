"use client"

import Link from "next/link"
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react"
import { AlertCircleIcon, CircleCheckIcon, LoaderCircleIcon, MailIcon } from "lucide-react"
import { SectionHeading } from "@/components/products"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { topics, validateContact, type ContactField, type ContactInput, type ContactResponse, type FieldErrors, type Topic } from "@/lib/contact-schema"
import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"

type Values = { name: string; email: string; company: string; topic: Topic | ""; message: string; privacy: boolean }
type Status = "idle" | "sending" | "success" | "error"

const initialValues: Values = { name: "", email: "", company: "", topic: "", message: "", privacy: false }
const fieldOrder: ContactField[] = ["name", "email", "company", "topic", "message", "privacy"]
// Big, calm controls: 48px tall, 16px text on every screen (no zoom-on-focus on iOS)
const control = "h-12 rounded-xl bg-background px-3.5 text-base md:text-base"

const toInput = (v: Values) => ({ ...v, company: v.company || undefined, topic: v.topic || undefined })

function fieldError(values: Values, field: ContactField) {
  const result = validateContact(toInput(values))
  return result.ok ? undefined : result.errors[field]
}

function Field({ id, label, hint, error, children }: { id: string; label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div className="grid content-start gap-2">
      <Label htmlFor={id} className="text-base font-bold">
        {label}
        {hint && <span className="font-normal text-muted-foreground">({hint})</span>}
      </Label>
      {children}
      {error && <ErrorText id={`${id}-error`}>{error}</ErrorText>}
    </div>
  )
}

function ErrorText({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="flex items-start gap-1.5 text-sm font-medium text-destructive">
      <AlertCircleIcon className="mt-0.5 size-4 shrink-0" aria-hidden /> {children}
    </p>
  )
}

export function ContactForm() {
  const { t, locale } = useI18n()
  const f = t.contact.fields
  const [values, setValues] = useState<Values>(initialValues)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<Status>("idle")
  const [sent, setSent] = useState<ContactInput | null>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const successRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (status === "success") successRef.current?.focus()
  }, [status])

  function update<K extends keyof Values>(field: K, value: Values[K]) {
    const next = { ...values, [field]: value }
    setValues(next)
    // A field already showing an error is re-checked live, so the message disappears as soon as it's fixed.
    if (errors[field]) setErrors((e) => ({ ...e, [field]: fieldError(next, field) }))
  }

  const validateOnBlur = (field: ContactField) => setErrors((e) => ({ ...e, [field]: fieldError(values, field) }))

  function showErrors(next: FieldErrors) {
    setErrors(next)
    const first = fieldOrder.find((field) => next[field])
    if (first) formRef.current?.querySelector<HTMLElement>(`#field-${first}`)?.focus()
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    const result = validateContact(toInput(values))
    if (!result.ok) return showErrors(result.errors)

    setStatus("sending")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...result.data, locale }),
      })
      const data = (await res.json()) as ContactResponse
      if (data.ok) {
        setSent(result.data)
        setValues(initialValues)
        setErrors({})
        setStatus("success")
      } else if (data.errors && Object.keys(data.errors).length) {
        setStatus("idle")
        showErrors(data.errors)
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    }
  }

  const err = (field: ContactField) => (errors[field] ? t.contact.errors[errors[field]] : undefined)
  const a11y = (field: ContactField) => ({
    id: `field-${field}`,
    "aria-invalid": !!errors[field],
    "aria-describedby": errors[field] ? `field-${field}-error` : undefined,
    onBlur: () => validateOnBlur(field),
  })
  const hasErrors = Object.values(errors).some(Boolean)

  return (
    <section id="contact" className="border-t bg-notebook">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:px-8 md:py-22 lg:grid-cols-[1fr_1.3fr] lg:gap-16 lg:px-16">
        <div>
          <SectionHeading title={t.contact.title} text={t.contact.text} />
          <h3 className="mt-10 font-sans text-lg font-bold tracking-normal">{t.contact.direct}</h3>
          <ul className="mt-3 space-y-3">
            {t.contact.emails.map((e) => (
              <li key={e.email}>
                <a href={`mailto:${e.email}`} className="group flex items-center gap-3">
                  <MailIcon className="size-5 text-primary" aria-hidden />
                  <span>
                    <span className="block text-[15px] text-muted-foreground">{e.label}</span>
                    <span className="font-bold text-primary underline-offset-4 group-hover:underline">{e.email}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border-2 border-border bg-background p-5 sm:p-8">
          {status === "success" ? (
            <div className="flex flex-col items-start py-8 animate-in fade-in zoom-in-95 duration-500" role="status">
              <CircleCheckIcon className="size-14 text-primary" aria-hidden />
              <h3 ref={successRef} tabIndex={-1} className="mt-6 text-3xl font-semibold outline-none">
                {t.contact.success.title}
              </h3>
              <p className="mt-3 text-lg text-muted-foreground">
                {t.contact.success.before} <strong className="text-foreground">{sent?.email}</strong> {t.contact.success.after}
              </p>
              {sent && (
                // Exactly what the server stored (data/submissions.json), so nobody has to wonder what was sent.
                <div className="mt-6 w-full rounded-2xl bg-muted p-5">
                  <h4 className="font-bold">{t.contact.success.received}</h4>
                  <dl className="mt-3 grid gap-x-6 gap-y-2 text-base sm:grid-cols-[auto_1fr]">
                    {(
                      [
                        [f.name, sent.name],
                        [f.email, sent.email],
                        [f.company, sent.company],
                        [f.topic, t.contact.topics[sent.topic]],
                        [f.message, sent.message],
                      ] as const
                    ).map(([label, value]) =>
                      value ? (
                        <div key={label} className="contents">
                          <dt className="text-muted-foreground">{label}</dt>
                          <dd className="whitespace-pre-line break-words">{value}</dd>
                        </div>
                      ) : null
                    )}
                  </dl>
                </div>
              )}
              <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Button size="xl" onClick={() => setStatus("idle")}>
                  {t.contact.success.again}
                </Button>
                <Button asChild size="xl" variant="outline">
                  <Link href="#home">{t.contact.success.top}</Link>
                </Button>
              </div>
            </div>
          ) : (
            <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <Field id="field-name" label={f.name} error={err("name")}>
                  <Input {...a11y("name")} autoComplete="name" placeholder={f.namePlaceholder} value={values.name} onChange={(e) => update("name", e.target.value)} className={control} />
                </Field>
                <Field id="field-email" label={f.email} error={err("email")}>
                  <Input {...a11y("email")} type="email" autoComplete="email" inputMode="email" placeholder={f.emailPlaceholder} value={values.email} onChange={(e) => update("email", e.target.value)} className={control} />
                </Field>
              </div>

              <Field id="field-company" label={f.company} hint={f.optional} error={err("company")}>
                <Input {...a11y("company")} autoComplete="organization" placeholder={f.companyPlaceholder} value={values.company} onChange={(e) => update("company", e.target.value)} className={control} />
              </Field>

              <fieldset className="grid gap-2" aria-describedby={errors.topic ? "field-topic-error" : undefined}>
                <legend className="mb-2 text-base font-bold">{f.topic}</legend>
                <div className="grid gap-2 sm:flex sm:flex-wrap">
                  {topics.map((topic, i) => (
                    <label
                      key={topic}
                      className={cn(
                        "cursor-pointer rounded-xl border-2 border-input px-4 py-2.5 text-center text-base font-bold transition-colors hover:border-primary/60 has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50",
                        values.topic === topic && "border-primary bg-accent text-accent-foreground",
                        errors.topic && "border-destructive/60"
                      )}
                    >
                      <input
                        type="radio"
                        name="topic"
                        id={i === 0 ? "field-topic" : undefined}
                        value={topic}
                        checked={values.topic === topic}
                        onChange={() => update("topic", topic)}
                        className="sr-only"
                      />
                      {t.contact.topics[topic]}
                    </label>
                  ))}
                </div>
                {errors.topic && <ErrorText id="field-topic-error">{err("topic")}</ErrorText>}
              </fieldset>

              <Field id="field-message" label={f.message} error={err("message")}>
                <Textarea {...a11y("message")} rows={5} className="min-h-32 rounded-xl bg-background px-3.5 py-3 text-base md:text-base" placeholder={f.messagePlaceholder} value={values.message} onChange={(e) => update("message", e.target.value)} />
              </Field>

              <div className="grid gap-2">
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="field-privacy"
                    checked={values.privacy}
                    onCheckedChange={(checked) => update("privacy", checked === true)}
                    aria-invalid={!!errors.privacy}
                    aria-describedby={errors.privacy ? "field-privacy-error" : undefined}
                    className="mt-0.5 size-6 rounded-md border-2"
                  />
                  <Label htmlFor="field-privacy" className="block text-base leading-relaxed font-normal">
                    {f.privacyBefore}{" "}
                    <Link href="/privacy" target="_blank" className="font-bold text-primary underline underline-offset-4">
                      {f.privacyLink}
                    </Link>{" "}
                    {f.privacyAfter}
                  </Label>
                </div>
                {errors.privacy && <ErrorText id="field-privacy-error">{err("privacy")}</ErrorText>}
              </div>

              {status === "error" && (
                <div role="alert" className="flex gap-2 rounded-xl border border-destructive/40 bg-destructive/5 p-4 text-sm font-medium text-destructive">
                  <AlertCircleIcon className="size-4 shrink-0 translate-y-0.5" aria-hidden /> {t.contact.serverError}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4">
                <Button type="submit" size="xl" disabled={status === "sending"} className="w-full sm:w-auto">
                  {status === "sending" ? (
                    <>
                      <LoaderCircleIcon className="animate-spin" aria-hidden /> {t.contact.sending}
                    </>
                  ) : (
                    <>
                      {t.contact.submit}
                    </>
                  )}
                </Button>
                {hasErrors && (
                  <p role="alert" className="text-sm font-medium text-destructive">
                    {t.contact.fixFields}
                  </p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
