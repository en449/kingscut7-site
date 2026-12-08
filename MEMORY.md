# MEMORY — kingscut7-site

Project memory. Read when working here. Update Changelog on create/change/delete.

## Stack / layout
- Next.js 16 (App Router, Turbopack), TypeScript, framer-motion, Tailwind-ish CSS vars.
- `app/page.tsx` composes section components from `components/`.
- Key components: `KingsHero`, `TeamSection`, `PromoPopup`, `Reviews`, `GallerySection`, `Location`, `Footer`, `Nav`.
- Brand barbershop site (KINGSCUT7). Neon-on-dark theme via `--color-*` CSS vars.

## Deploy
- GitHub remote: `github.com/en449/kingscut7-site`, branch `main`.
- Vercel auto-deploys on push to `main`.
- Run locally: `npm install` then `npm run dev` (http://localhost:3000).

## Conventions
- After finishing a change, ALWAYS ask the user whether to commit + push. Never leave work only local.

## Changelog
- 2026-07-20: **Google reviews synced — commit `75c3d62`, pushed to main, LIVE + verified on kingscut7.de.**
  Live profile = 5,0 · **27 Rezensionen** (15 with text, 12 rating-only). The count was stale AND
  inconsistent in five places, each showing a different number; all now read `27`:
  `KingsHero` badge (was 11), `TrustStrip` stat (was 11), `Reviews` badge (was 20),
  `app/layout.tsx` JSON-LD `aggregateRating.reviewCount` (was 18), `public/llms.txt` (was 11).
  **When updating reviews, all five must move together** — that's the failure mode that produced
  four different numbers on one page.
  `Reviews` cards 6 -> 9 (fills the 3-col grid exactly), ordered newest first; added Mani,
  Amo 053, ATAR SHOP; restored the truncated final sentence of the Cosmo review.
  Deliberately left out: **Lenn** (best-written review on the profile but ~5x longer than any
  other — would stretch a grid row; use a featured-review block if we want it) and
  **Enno Lensch** (the user's own review — counted in the 27, not shown as a card).
  Verified on the production URL after deploy: all 5 counts + 9 card names + llms.txt.
  **Scraping gotcha (cost most of the session):** Google Maps serves a *restricted view* with only
  3 reviews plus the notice "Die Ansicht ist beschränkt…" until the EU consent wall is actually
  answered — setting `SOCS`/`CONSENT` cookies by hand does NOT work. Working recipe:
  navigate to `consent.google.com/m?continue=<place-url>&gl=DE&hl=de`, click **"Alle ablehnen"**,
  then re-navigate to the place URL (the consent redirect strips the `data=` param, so go back
  explicitly) with `!9m1!1b1` inside `data=` to land on the reviews tab. Then scroll the
  *second* `.m6QErb.DxyBCb.kA9KIf.dS8AEf` pane (the one where `scrollHeight > clientHeight` —
  the first match is the wrong pane) until the count stops growing. Review cards are `div.jftiEf`;
  name `.d4r55`, date `.rsqaWe`, text `.wiI7pd`, expand via `button.w8nwRe`.
  NOTE: `innerText` returns UPPERCASED badge text (CSS `text-transform`), so verify live counts
  case-insensitively or you'll think the edit didn't land.
- 2026-06-15: Deactivated entry popup — `PromoPopup` gated behind `PROMO_ENABLED = false` flag (component kept intact, flip to `true` to re-enable). Renamed team member Toni/Barber -> Secil/Meisterin in `TeamSection` (card + image alt). Commit `77362d1`, pushed to main.
