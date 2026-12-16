# ONE Tech website

A bilingual (Italian / English) one-page site for ONE Tech, built for the front-end React technical task.
Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui (Radix) and zod.

## Run it

Requires Node.js 20.9 or newer and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Production build: `pnpm build && pnpm start`. Checks: `pnpm exec next typegen && pnpm exec tsc --noEmit` (typegen creates the route types Next generates) and `pnpm lint`.

## Try it

1. **Cookie banner:** it opens on the first visit. Nothing is tracked until you choose. "Accept analytics" loads a mock script that writes one line in the browser console. "Refuse" loads nothing. You can change your choice under "Cookie preferences" in the footer.
2. **Language:** IT / EN in the header. The first visit follows your browser's language, and the page arrives already translated.
3. **Dark theme:** the sun / moon button in the header. The first visit follows your system setting.
4. **Form:** submit it empty to see the errors, then send a real message. The server checks the data again, prints it in the terminal and appends it to `data/submissions.json`; the page then shows exactly what was received.
5. **Privacy and cookie policy:** `/privacy`.

| What | Where |
| --- | --- |
| Copy (IT + EN) | `lib/content.ts` |
| Form, shared validation | `components/contact-form.tsx`, `lib/contact-schema.ts` |
| Backend | `app/api/contact/route.ts` → `data/submissions.json` |
| Language, theme | `proxy.ts`, `lib/i18n.tsx`, `components/theme-toggle.tsx` |
| Consent | `lib/consent.tsx`, `components/consent-banner.tsx`, `components/analytics.tsx` |

## Why it looks and works like this

1. **Idea:** the headline is the animation. A scribble crosses out "It's a mess?" and straightens into "It was.".
2. **That line is the navigation:** a metro map. Sections are stations; an orange dot says "you are here".
3. **Easy for everyone:** hyperlegible type, text of 16px+, tap targets of 44px+, errors that say how to fix them.
4. **GDPR first:** nothing tracks before consent, Refuse looks exactly like Accept, withdrawing reloads the page.
5. **One zod schema** checks the form on client and server. Its messages are keys, so both languages work.
6. **No flash, no jump:** both languages are prerendered and the server picks one per visitor; the theme is set before the first paint. Lighthouse: 100 in every category, in both languages and themes.
7. **Few dependencies:** an API route is the backend, Radix gives accessible widgets, zod is the only extra.
8. **Trade-offs:** JSON-file storage (a database in production); `[placeholders]` instead of invented legal data.
