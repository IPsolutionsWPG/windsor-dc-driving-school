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

## Booking flow
Text-to-book dialog builds an sms: message (Name / Phone / Plan / Preferred
start / Pickup area) that pastes directly into Dill's Dashboard importer
(windsor-dc-dashboard.vercel.app). No form data is stored on the site.

## Dashboard connection (free, no backend) — 2026-12-17

The booking dialog's text/email message keeps the human-readable importer
format (Name / Phone / Plan / Preferred start / Pickup area / Note) and
appends: `Add to dashboard: https://windsor-dc-dashboard.vercel.app/#import=<encoded fields>`.
Dill taps that link in the student's text, unlocks the dashboard PIN, sees a
confirm preview, and adds the request. No server, account or cost. Privacy:
details travel in the student's own text message, same as before; the link
contains only what the student typed. Dashboard data stays in that browser's
localStorage only; its PIN is a privacy screen, not security. The plain
paste importer remains as fallback.

## Mobile pass — 2026-12-17

Most visitors are on phones: left-aligned single column, hero price ($80) /
5.0-from-903 proof / Book CTA in the first screen, sticky Call / Text / Book
bar with safe-area inset, 48px+ targets everywhere, full-screen booking
sheet with 16px inputs (no iOS zoom), pricing cards and FAQ stack with no
horizontal scroll at 360–390px. Owner facts added: MPI-certified instructor,
Nepali/Hindi/English/Urdu, Class 5 only, newcomers welcome, pickup all of
Winnipeg, open all holidays, cash + e-transfer, MPI 5-hour verification
package mentioned without a price (call/text for price).
