# CareConnect web

React + Vite + TypeScript front end for CareConnect, built from the design canvas (Clinical Blue, light and dark).

## Run it

```bash
npm install
cp .env.example .env.local   # optional
npm run dev                  # http://localhost:5173
npm test                     # unit and screen tests
npm run build                # type-check and production build
```

## What is built

| Design screen | Route | Status |
| --- | --- | --- |
| P1 Landing | `/` | Built, light and dark, desktop and phone |
| P6 Login (three steps, six-digit code boxes) | `/login` | Built. Demo mode in development, see below |
| P2 to P5, P7 | `/caregivers`, `/caregivers/:id`, `/homecare/:city`, `/trust`, `/legal/:page` | Routed, shows a "in the build queue" page |
| F1 to F12, C1 to C10, A1 to A6 | `/app/*`, `/caregiver/*`, `/admin/*` | Routed, placeholder |

## How it is organised

```
src/
  styles/tokens.css      Design tokens, both themes (names match the design system)
  styles/*.css           Global, component and page styles
  theme/                 ThemeProvider: light or dark, saved, no flash on load
  components/ui/         Button, TextField, SelectField, Badge, Photo, OtpInput, Icon
  components/layout/     PublicLayout (header, footer), ThemeToggle
  pages/                 Landing (sections in pages/landing), Login, ComingSoon
  api/                   fetch client, waitlist and auth calls
  config/site.ts         Real figures only (see below)
  lib/phone.ts           Phone number helpers
```

## Decisions worth knowing

- **Fonts:** Montserrat for headers, numbers and buttons; Syne for paragraphs. Both are self-hosted through `@fontsource`, so there are no third-party font requests. Only the character sets a page needs are downloaded.
- **Themes:** `data-theme="light" | "dark"` on `<html>`. A tiny script in `index.html` sets it before first paint. The header button switches it and the choice is remembered.
- **Real content only:** `src/config/site.ts` holds the approved-caregiver count and the live cities. While they are `null` or empty, the page hides the count and shows "to be confirmed" for cities. Testimonials show only in development until real, consented ones are added.
- **Images:** `Photo` shows the real image when it has a `src`. Until licensed photos arrive it shows a neutral block (and, in development, what image belongs there and its size).
- **Waitlist and sign-in need the API.** Set `VITE_API_URL`. The waitlist posts to `POST /waitlist`; sign-in uses `POST /auth/request-code`, `/auth/verify-code` and `/auth/role`. With `VITE_AUTH_DEMO=true` (development builds only) any six digits sign in so the screens can be reviewed. Production builds ignore that flag.

## Next

1. Express + MongoDB API: waitlist, phone sign-in with six-digit code, roles.
2. P2 and P3: search results and caregiver profile.
3. Family booking flow (F4 to F6) with Paystack.