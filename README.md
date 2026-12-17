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

## Open owner decision — PRIMARY PHONE
Site consistently uses (204) 290-8413 (visible, tel:/sms:, schema telephone).
Google profile primary is (431) 996-7341. Do not launch publicly until owner
picks one primary number; then align site, profile, car, Facebook, citations.
If 431 wins, find-replace 204-290-8413 / +12042908413 sitewide.

## Booking flow
Text-to-book dialog builds an sms: message (Name / Phone / Plan / Preferred
start / Pickup area) that pastes directly into Dill's Dashboard importer
(windsor-dc-dashboard.vercel.app). No form data is stored on the site.
