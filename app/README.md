# Site

One Next.js app serves every Event Page. The terms are in `docs/glossary.md`.

## Layout

- `app/(<slug>)/`: one route group per Event Page, with its own root layout, so one page's design system never reaches another. It holds the page's design system copy (`_design/`), components, assets and `event.ts`, the Event's facts.
- `app/(<slug>)/<slug>/page.tsx`: the page itself.
- `app/(legal)/`: pages that speak for One House Project rather than one Event, such as `/privacy`. It has its own root layout and plain styles, and no design system.
- `app/(nye-team)/`: the NYE recruitment pages, `/nye/sales` (phone team) and `/nye/partners` (community partners). They use the NYE design system but have their own root layout, so the Meta Pixel never loads there, and they are unlisted. Their signup routes live under each page. `recruit.ts` holds the offer facts, `_signup/` the server logic with its tests, `_recruit/` the page components. Signups need `GIVEBUTTER_API_KEY`, `RESEND_API_KEY` and `SIGNUP_NOTIFY_TO` (see `.env.example`).
- `app/global-not-found.tsx`: the 404 for every unmatched address.
- `next.config.ts`: redirects the bare address to one Slug.

Event Pages share nothing. Start a new one by copying the closest existing group; issue 3 records when to revisit that.

## Before writing code

- Next.js here is newer than most training data. Read the matching guide in `node_modules/next/dist/docs/` first.
- A page uses exactly one design system. Read `_design/README.md` in its group, the design system's own README copied unchanged, and apply its hard rules and finish checklist.
- Ticket buttons come from `_components/givebutter.tsx`. The reasons are in `docs/research/2026-11-14-givebutter-embedded-checkout.md`.
- The Meta Pixel loads on the NYE page only when `NEXT_PUBLIC_META_PIXEL_ID` is set, and it is set in Vercel Production only. Our code sends `PageView`, `TicketClick` and the custom event `DrawingEntry` (one per new drawing entry). Drawing entries stay a custom event so ticket ads optimize only toward ticket buyers. Givebutter's widget sends the checkout events (`AddToCart`, `InitiateCheckout`, `Purchase`), so never send those ourselves.

## Check

Run `npm run lint`, `npx tsc --noEmit` and `npm run build`, then open the page with the `site` launch configuration.
