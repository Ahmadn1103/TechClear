@AGENTS.md

# Tech Clear — Project Reference

## Overview
Tech Clear (always two words in copy) is a Next.js 16 (App Router) site. As of Phase 1 (requirements v2.1 plus Abdullah's Dec 11 content pack, in `docs/scope/`) the homepage is **B2B-first**: custom AI agents and automation for startups and small/local businesses in the DMV. The PM + AI Flagship Program (bootcamp) lives on its own page, with no price or dates shown.

**Live domain:** `https://techclear.org` (canonical)
**Internal contact email:** `contact@techclear.org`
**Stack:** Next.js 16.2.6 · React 19 · TypeScript 5 · Tailwind CSS 4 · Framer Motion · HubSpot · Resend

Site-wide constants (site name/URL, contact email, social links, discovery-call URL, `NAV_LINKS`, homepage `SECTION_IDS`) live in `lib/site.ts`. Every discovery-call button uses `components/site/DiscoveryCallButton.tsx` (opens the Calendly/Zoom event directly in a new tab; the hero and header use its `light` variant). Shared chrome: `components/site/SiteHeader.tsx`, `SiteFooter.tsx`. `LegacyAnchorRedirect.tsx` sends old `/#bootcamp`, `/#waitlist`, `/#enroll` hashes to `/bootcamp` (mounted on `/`).

---

## Status (Phase 1)

| Item | State |
|------|-------|
| Branch / PR | `phase-1-b2b-homepage`, PR #17 into `main` (not merged; deploys to production on merge) |
| Homepage + `/bootcamp` | Built and checked in a browser (desktop + mobile) |
| HubSpot forms | B2B form live (portal `246214375`, B2B form GUID set in `.env.local`; mirror in Vercel). Bootcamp form GUID not created yet: those submissions go to HubSpot CRM directly |
| Headshot | Placeholder "AR" until Abdullah sends it (`photoSrc` in `components/home/About.tsx`) |
| Phase 2 (around Dec 21) | Testimonials, DC Chamber results, analytics, social sharing image (`og-image.png`), sitemap, Lighthouse |

Discovery-call link: `https://calendly.com/contact-techclear/30min` (set Dec 11, replaces the `abdullah-r52` links). Open items to confirm with Abdullah: whether the bootcamp phone field is required (currently required), the headings/FAQ wording written where his copy gave only topics, and which project is production for techclear.org.

---

## Routes

| Route | Purpose |
|-------|---------|
| `/` | B2B homepage (sections in `components/home/*`, ids from `SECTION_IDS`) |
| `/bootcamp` | PM + AI Flagship Program: VSL (click-to-load), cards, four phases, interest form |
| `/api/forms/b2b`, `/api/forms/bootcamp` | Form submissions to HubSpot Forms API (`lib/hubspot-forms.ts`) |
| `/api/contact`, `/api/waitlist`, `/api/webhooks/stripe` | Legacy API routes, left in place |
| `/vsl`, `/register`, `/register/success` | Legacy pages, left in place |

### Homepage sections (order in `app/page.tsx`)
Hero (cobalt) → ProofStrip → WhatWeBuild (`#services`) → HowItWorks (`#how-it-works`) → WhoItsFor → ChamberEngagement → About (`#about`) → FAQ (`#faq`) → FinalCTA (`#contact`, discovery button + B2B inquiry form). Testimonials and Chamber results are intentionally not rendered (Phase 2).

---

## HubSpot Forms (Phase 1 lead capture)

Each submission runs two steps in parallel (`handleFormRequest` in `lib/hubspot-forms.ts`, steps in `lib/lead-fallback.ts`): **HubSpot** (every time: contact upsert with every answer + a note with the full submission via `HUBSPOT_ACCESS_TOKEN`; then the Forms API when the form GUID is set). The custom contact properties `lead_source`, `business_size`, `what_to_automate`, `how_did_you_hear`, `bootcamp_goal` must exist in HubSpot; until they do, only standard fields are set and the note carries every answer. The private app token lacks `crm.schemas.contacts.write`, so they must be created in the HubSpot UI or the scope added and **Resend**, two emails: the full submission to `contact@techclear.org` (reply-to the lead) and a thank-you confirmation to the lead (reply-to `contact@techclear.org`; B2B version includes the discovery-call button). The confirmation is best effort and does not decide success. The visitor sees success if either step worked.

Both forms submit server-side to `https://api.hsforms.com/submissions/v3/integration/submit/{portalId}/{formGuid}` so each submission creates/updates a contact and can trigger Abdullah's workflows.

- Env vars: `HUBSPOT_PORTAL_ID`, `HUBSPOT_B2B_FORM_GUID`, `HUBSPOT_BOOTCAMP_FORM_GUID` (see `.env.example`). If any is missing the route logs the names and returns 503; it never fakes success.
- `lead_source` is set on the server (never trusted from the client): `Website B2B inquiry` / `Website Bootcamp interest`.
- Spam protection: hidden honeypot field `website`, 20 KB body cap, in-memory rate limit (5 per IP per 10 min per form).
- HubSpot internal field names (must exist on the form and as contact properties): `firstname`, `lastname`, `email`, `phone`, `company`, `business_size` (`1 to 5` / `6 to 20` / `21 to 100` / `100+`), `what_to_automate`, `how_did_you_hear`, `bootcamp_goal`, `lead_source`.
- HubSpot sends the notification to `contact@techclear.org` (Abdullah configures it on each form).

---

## Integrations (legacy, still in the codebase)

### HubSpot CRM API
- `lib/hubspot.ts` — `createOrUpdateContact()`, `createContactNote()`, `addContactToList()`; used by the legacy `/api/contact`, `/api/waitlist` and the Stripe webhook
- Env var: `HUBSPOT_ACCESS_TOKEN`

### Resend Email
Sending from `contact@techclear.org` (domain verified).
- `lib/resend.ts` — waitlist/enrollment/contact emails; `lib/mailer.ts` — internal notification
- Internal notifications go to `abdullah.r52@gmail.com` + `contact@techclear.org`
- Env vars: `RESEND_API_KEY`, `RESEND_FROM_EMAIL`

### Stripe (student program, not part of Phase 1)
The $3,000 Payment Link flow (`/register`, `app/api/webhooks/stripe/route.ts`) is unchanged but no longer linked from the site; B2B pricing and Stripe changes are out of scope. Env vars: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`.

---

## Environment Variables (.env.local, mirror in Vercel)

```
# HubSpot Forms (Phase 1: needed before go-live)
HUBSPOT_PORTAL_ID=
HUBSPOT_B2B_FORM_GUID=
HUBSPOT_BOOTCAMP_FORM_GUID=

# Legacy
HUBSPOT_ACCESS_TOKEN=
RESEND_API_KEY=
RESEND_FROM_EMAIL=contact@techclear.org
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
```

---

## Assets

```
public/assets/
  branding/
    1.png   — Logo (white wordmark on cobalt); header, footer, JSON-LD
    5.png   — Icon/mark (favicon, iOS icon)
  images/
    bootcamp.png   — /bootcamp hero image
```

`/assets/branding/og-image.png` (1200x630) is referenced for social sharing but **does not exist yet** (Phase 2).

---

## Design System

- **Brand:** cobalt `#211FFC`, white, dark ink (`#0B1030`), black. White wordmark on cobalt is the main look (reference: `docs/scope/Tech_Clear_B2B_Service_Guide.png`).
- **Contrast:** cobalt on black is only ~2.7:1, so use cobalt for fills, borders and accents only, never text on dark; white on cobalt is ~7.9:1.
- **Fonts:** Playfair Display (italic headings), Inter (body, bold sans in hero/stat figures)
- **Layout:** dark sections (`#000`, `#050505`) alternating with cobalt/white sections (hero, proof strip, how it works)
- **Buttons:** `DiscoveryCallButton` variants: `primary` = cobalt fill, white text; `light` = white fill, cobalt text (cobalt sections and the header)
- **Header:** dark-ink glass bar (`#0B1030`) at all times so it stands apart from the cobalt hero; uses `public/assets/branding/logo-white.png` (transparent white wordmark cut from `1.png`); sliding pill marks the hovered/current section; scroll-progress line along its bottom edge
- **Hero motion:** ambient CSS animations (`.hero-*` in `globals.css`: drifting light, grid beams, orbit ring, ticker, grain), cursor spotlight + card tilt, word-by-word headline reveal, and `HeroAgentRun` (decorative looping agent-run card, no figures). All stop under reduced motion
- **Corners:** square (`rounded-none`) by default; the four How-it-works step cards are rounded to match the service guide
- **Cursor:** custom ring + dot on desktop; disabled on `/bootcamp` (native cursor over the form) via `usePathname()` in `components/CustomCursor.tsx`; `.no-custom-cursor` in `globals.css` opts a page out of `cursor: none`
- **Animation:** Framer Motion reveals wrapped in `MotionConfig reducedMotion="user"`; `html { scroll-padding-top: 6rem }` clears the fixed header on anchor jumps
- **Accessibility:** WCAG AA contrast, keyboard-navigable forms with bound labels and aria-live status, alt text

---

## Copy rules

"Tech Clear" is two words everywhere (the URL `techclear.org`, the handle `@Techclear.co` and the `contact@techclear.org` email keep their spelling). Tone: clear, warm, plain English, benefits first. No prices, no dates on `/bootcamp`, and no statistics other than the three in the proof strip (10 DC Chamber of Commerce businesses, 250 students trained, 83% success rate). The DC Chamber is named in text only (no logo, results or quotes until Phase 2).

---

## Known issues

| Issue | Note |
|-------|------|
| ESLint error in `components/CustomCursor.tsx` | `react-hooks/set-state-in-effect` on `setMounted(true)`; pre-existing, build still passes |
| In-memory rate limit | Each serverless instance counts separately; fine for launch, move to a shared store if spam appears |
| Strict Mode | `reactStrictMode` is disabled in `next.config.ts` (prevents double-fired animations in dev) |
