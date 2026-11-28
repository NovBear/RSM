# Owner verification checklist — before this site goes live

Items I could not confirm from public sources. Each one is either already softened
in the build or flagged here. Nothing below is invented.

## 1. Google Business listing — confirmed 4.9 from 108 reviews
The site now shows **4.9 / 5 from 108 reviews** and links to the listing
(`https://www.google.com/maps?cid=83982189051688036`). Re-check the number before
launch; review counts move.

## 2. ⚠️ Address vs. Google pin — CONFLICT, needs your answer
- Published address (website, invoices, Companies House): **Harding Road, Stoke Gifford, BS34 8AP**
- Google Business pin: near **Montpellier / Cheltenham Road, central Bristol** (~4 miles away)

One is out of date. Until you confirm which, the site keeps the published postal
address and I have **removed the geo coordinates from structured data** so Google
does not see a pin that contradicts the address. Tell me which is right and I will
update both.

## 3. ⚠️ Opening hours — CONFLICT
Google shows **24 hours Mon–Fri, 9am–5pm Sat** (Google currently reports "Opens
12 AM Mon"). The site shows **8am–6pm Mon–Fri, 9am–1pm Sat**, which came from your
original website. Confirm the real hours and I will match both.

## 4. Removed / softened wording (unverifiable as written)

| Was | Now |
|---|---|
| "Fully insured for all roofing work carried out" | "Insurance details available on request" |
| "Experienced team, no subcontract surprises" | "Experienced roofing team, based in Stoke Gifford" |
| "All 37 Bristol postcode districts" | "Bristol and the BS postcode area" |

If you *are* fully insured and *do* use only your own team, say so and the stronger
wording goes back — it just cannot be stated without your confirmation.

## 5. Added because anyone can check them
- Companies House **06389004**, incorporated 3 October 2007, linked on the Reviews page.
- Yell 5.0 (13 ratings) and Checkatrade 9.94 (42 reviews) cards, matching your badges.

## 6. Reviews
The nine reviews on the site are reproduced word for word from your own website and
Checkatrade listing, with a link to the source. Google's review text cannot be read
without signing in, so reviews that exist only on the Google listing are **not**
reproduced — the page quotes the 4.9 / 108 aggregate and links out instead.

There was a stale Google badge image reading "5.0 · 22 reviews"; it has been cropped
back to just the Google mark so it cannot contradict the verified 4.9 / 108.

## 7. Photos
Hero, project and before/after images are your own photographs from the current site.
The "team" and some gallery shots are labelled CC0 reference photography in `README.md`
— replace with real job photos when you have them (P4).

## 8. Quote form
Set `VITE_FORMSPREE_ID` (or `VITE_FORM_ENDPOINT`) in `.env` before building, or the
form falls back to a pre-filled email. See `SETUP.md`.
