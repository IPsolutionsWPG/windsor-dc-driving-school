# Windsor DC Driving School — new public website (preview)

Single-file static site prepared 2026-12-17 from Prasan's uploaded HTML.

## Preview phase (current)
- Deploy to the EXISTING Vercel project windsor-dc-driving-school
  (windsor-dc-driving-school.vercel.app), replacing the Dec 2 site, from the
  EXISTING repo IPsolutionsWPG/windsor-dc-driving-school. No new repo/project,
  no domain purchase.
- Page carries `noindex, nofollow` and robots.txt disallows all, so the
  preview does not split duplicate content with windsordcdrivingschool.com.
  Canonical already points at https://windsordcdrivingschool.com/.

## At domain switch (owner's Hostinger access required)
1. Remove the noindex meta tag in index.html.
2. Replace robots.txt with Allow: / + Sitemap line (see comment in file).
3. Point windsordcdrivingschool.com DNS at Vercel; redirect old WordPress
   pages (/about/, /winnipeg/, /contact/) to /.
4. Verify in Search Console (DNS TXT), submit sitemap.xml, request indexing.
5. Update Google Business Profile website link + booking link to the .com.

## Primary phone — owner-confirmed 2026-12-17
Primary call/text number is 204-290-8413 (site, tel:/sms:, schema all match).
Google Business Profile still shows (431) 996-7341 — align the profile to
204-290-8413 at launch so site, profile, car and citations agree.

## Booking flow — SAS-style direct text (2026-12-17)
No booking dialog/form. Every Book / Text / pricing button is a direct
sms: link to 204-290-8413 with a prefilled set message (plan-specific on
pricing buttons), e.g. "Hi, I'd like to book driving lessons with Windsor
DC. / Plan: 8 \u00d7 90-minute lessons \u2014 $630 / Name: / Pickup area: /
Preferred day/time: ". Generic Book buttons use "Plan: not sure yet".
Static hrefs use the ?&body= pattern; JS rewrites to &body= on Apple
devices and ?body= elsewhere. The student fills in name/pickup/time in
their messaging app and sends. Dill pastes the received text into the
dashboard importer (windsor-dc-dashboard.vercel.app) as before.

Tradeoff: the earlier tap-to-import dashboard link is REMOVED, because
the site no longer collects the student's details, so there is nothing
to encode. Paste importer is now the intake. No form data is stored.

## Photos + About (2026-12-17)
- images/instructor.jpg \u2014 photo Prasan uploaded 2026-12-17, cropped
  head-and-shoulders, 800\u00d71091. About copy names him "Dil" (spelling in
  the site's Google reviews; dashboard branding says "Dill" \u2014 confirm
  preferred spelling).
- images/training-car-prius.jpg \u2014 white Prius with Windsor DC roof sign,
  previously hotlinked from windsordcdrivingschool.com uploads; now a
  local file.
- images/training-car-civic.jpg + images/lesson-whiteboard.jpg \u2014 from
  the business's Places gallery (place_id 1913725252861312, Yelp-sourced):
  Civic with roof sign (captioned dual brakes/dual mirror) and whiteboard
  intersection lesson. Downloaded local; no hotlinks, no stock.
- About facts are owner-confirmed only: MPI-certified, Class 5, newcomers,
  pickup all Winnipeg, open all holidays, cash/e-transfer, 5.0/903,
  from $80, MPI 5-hour package without price. Languages shown as chips +
  sentence: English, Nepali, Hindi, Urdu.

## Mobile pass — 2026-12-17

Most visitors are on phones: left-aligned single column, hero price ($80) /
5.0-from-903 proof / Book CTA in the first screen, sticky Call / Text / Book
bar with safe-area inset, 48px+ targets everywhere, pricing cards and FAQ stack with no
horizontal scroll at 360–390px. Owner facts added: MPI-certified instructor,
Nepali/Hindi/English/Urdu, Class 5 only, newcomers welcome, pickup all of
Winnipeg, open all holidays, cash + e-transfer, MPI 5-hour verification
package mentioned without a price (call/text for price).

## Security (2026-12-17 hardening)
- `vercel.json` sets CSP, X-Frame-Options DENY / frame-ancestors none, nosniff, Referrer-Policy, Permissions-Policy (camera/mic/location/payment off), COOP/CORP, HSTS. Meta CSP + referrer are fallbacks if hosted without headers.
- Inline script/style require CSP `unsafe-inline` until moved to separate files; no other script sources allowed. `connect-src 'none'` — page makes no API/tracker calls; dataLayer stub is local only, no GTM loaded.
- Only external requests: Google Fonts (fonts.googleapis.com/gstatic.com). Tradeoff: Google sees visitor IP/font request; self-hosting fonts would remove that. MPI/Google Maps are outbound links only (noopener noreferrer).
- No forms collect data; booking is a prefilled sms: text. Preview noindex stays until .com switch.
