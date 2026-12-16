@AGENTS.md

# ONE Tech — candidate website

## Overview
React site presenting ONE Tech (content from otech.one, rewritten) to clients, investors and partners.
Assessed on: taste (visuals, copy), solidity (GDPR consent, validated form, real backend) and
**extreme usability** — usable by non-technical people "without instructions". Clear CTAs, always obvious where you are.
Deliverable: public GitHub repo + README (setup steps + ≤10-line rationale of choices). No deploy.
Design direction: **"Who are you?"** audience switcher (Client / Investor / Partner) in the hero + step progress indicator.

## Stack (approved — do not add deps without asking)
Next.js 16 App Router · TypeScript · Tailwind v4 · shadcn/ui (Radix, `radix-nova`) · zod.
No react-hook-form, no i18n lib, no consent lib, no DB, no animation lib (CSS / tw-animate-css only).

## Architecture
- `/` one-page: Hero → Products → About → Contact. `/privacy`: privacy + cookie policy.
- `POST /api/contact`: validate with shared zod schema → append to `data/submissions.json` + `console.log` → `201 {ok:true}` | `400 {ok:false, errors}` | `500`.
- State: two React contexts only — `I18nProvider` (`locale`, localStorage, default from `navigator.language`)
  and `ConsentProvider` (`'accepted' | 'refused' | null`, localStorage). Everything else is local state.
- `Analytics` loads `public/mock-analytics.js` **only** when consent is `accepted`; refusing after accepting reloads the page.
- Footer "Cookie preferences" link reopens the banner. Accept and Refuse have equal visual weight.

## Folder structure
```
app/            layout.tsx, page.tsx, globals.css, privacy/page.tsx, api/contact/route.ts
components/     header, footer, hero, products, about, contact-form, consent-banner, analytics, lang-toggle
components/ui/  shadcn generated — don't hand-edit unless necessary
lib/            content.ts (EN+IT dictionary), i18n.tsx, consent.tsx, contact-schema.ts, utils.ts
public/         mock-analytics.js
data/           runtime submissions (gitignored)
```

## Conventions
- All user-facing copy lives in `lib/content.ts`; `en` is the source of truth, `it` must match `typeof en`. No hardcoded strings in components.
- zod error messages are dictionary **keys** (`'required'`, `'email'`…), rendered via `t.contact.errors[key]`.
- Types live next to their code; no `types/` folder. Flat structure, no extra abstraction layers.
- `"use client"` only where needed (context consumers, interactive components).
- kebab-case filenames, named exports for components, Tailwind classes + `cn()` for styling.
- Mobile-first; check 375px and desktop. Semantic HTML, a label for every field, visible focus, keyboard-usable banner.
- Small commits per step.

## Constraints
- No tracking script may load before explicit consent.
- Policy text must not invent legal data: use `[Data controller]`-style placeholders.
- No lorem ipsum anywhere.
- Next 16 has breaking changes: check `node_modules/next/dist/docs/` before using unfamiliar APIs.

## Commands
```
npm install
npm run dev        # http://localhost:3000
npx tsc --noEmit   # type check
npm run lint
npm run build
```

## Implementation order (35 min budget)
1 content.ts EN (5') · 2 i18n + toggle (3') · 3 header/hero/products/about/footer (8') · 4 schema + form (5') ·
5 API route (2') · 6 consent + analytics + privacy (5') · **checkpoint: all mandatory done** · 7 IT translation (3') · 8 polish (2') · 9 README + push (2').
Cut polish first if behind; bilingual is mandatory.
