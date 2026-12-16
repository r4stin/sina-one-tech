# ONE Tech website

A bilingual (Italian / English) one-page site for ONE Tech, built for the front-end React technical task.
Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui (Radix) and zod.

## Run it

Requires Node.js 20.9 or newer and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Production build: `pnpm build && pnpm start`. Checks: `pnpm exec tsc --noEmit` and `pnpm lint`.

## Try it

1. **Cookie banner:** it opens on the first visit. Nothing is tracked until you choose. "Accept analytics" loads a mock script that writes one line in the browser console. "Refuse" loads nothing. You can change your choice under "Cookie preferences" in the footer.
2. **Language:** use IT / EN in the header. The first visit follows your browser's language.
3. **Form:** submit it empty to see the errors, then send a real message. The server checks the data again, prints it in the terminal and appends it to `data/submissions.json`.
4. **Privacy and cookie policy:** `/privacy`.

| What | Where |
| --- | --- |
| Copy (IT + EN) | `lib/content.ts` |
| Form, shared validation | `components/contact-form.tsx`, `lib/contact-schema.ts` |
| Backend | `app/api/contact/route.ts` |
| Consent | `lib/consent.tsx`, `components/consent-banner.tsx`, `components/analytics.tsx` |

## Why it looks and works like this

1. **Idea:** the headline is the animation. A tangled scribble crosses out "It's a mess?" ("È un casino?") and straightens into one line: "It was." ("Lo era."). That line becomes a metro map.
2. **Navigation as a metro line:** sections are stations, an orange dot says "you are here", and the products are stops. Anyone can read a metro map without instructions.
3. **Easy for everyone:** Atkinson Hyperlegible type, text of 16px or more, tap targets of 44px or more, errors that say how to fix them, focus moved to the first error and to the confirmation, reduced motion respected.
4. **GDPR:** only technical storage (language and the consent choice) before consent. Accept and Refuse look the same. Withdrawing consent reloads the page so the script is gone.
5. **One zod schema** validates on both client and server. Its error messages are dictionary keys, so they show in both languages.
6. **No i18n library:** a single typed dictionary, and TypeScript forces the Italian copy to match the English.
7. **Few dependencies:** a Next.js API route is the backend, Radix provides the accessible menu and checkbox, and zod is the only extra package.
8. **Trade-offs:** JSON-file storage fits a single server, so a real site would use a database. The policy uses `[placeholders]` for legal data rather than inventing it. ARGO, ALL MESSAGE and MILO are kept short because otech.one only gives their names and categories.
