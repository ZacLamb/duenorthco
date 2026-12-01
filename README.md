# Due North Co. — duenorthco.co

Rebuild of duenorthco.co (Jupiter, FL design-build & construction) as a Node/Express + EJS site, deployed from GitHub to Railway (Bolt Sites project).

## Pages (33 indexable)
- Home, About, Contact, Subcontractors, Portfolio, Marlberry Residence project page
- 8 service pages: `/services/<slug>` (data/services.js)
- 14 town pages: `/service-areas/<slug>` (data/towns.js)
- Resource center + 2 guides (data/articles.js)
- `/sitemap.xml`, `/robots.txt`, JSON-LD on every page, 301s from old WordPress URLs

## Deploy
- `npm install` runs `scripts/fetch-images.js`, which downloads the Marlberry project photos from the old WordPress media library into `public/img/projects/`. If WordPress is gone, commit the photos there using the file names in `data/projects.js`.
- Env vars: `NODE_ENV=production`, `SITE_URL=https://duenorthco.co`, `LEAD_WEBHOOK_URL` (GHL inbound webhook for both forms).

## Checks
`npm start`, then `npm run check -- http://localhost:3000` crawls every page for broken links and orphans.
