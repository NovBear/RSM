# SETUP GUIDE — R.S.M. Roofing Bristol website

Two ways to go live. Pick one:

- **Route A — quickest (no coding):** upload the finished static site in `rsm-roofing-live-site.zip`. Takes about 15 minutes plus DNS.
- **Route B — full control:** build from source in `rsm-roofing-source.zip`, so the quote form delivers real email enquiries. Takes about 45 minutes.

You can start with Route A and switch to Route B later — the content is identical.

---

## 0. What you need first

| Thing | Notes |
| --- | --- |
| The two zips | `rsm-roofing-live-site.zip` and `rsm-roofing-source.zip` (in the workspace) |
| A hosting account or account login | Where `rsmroofingbristol.com` is registered / hosted now |
| A Formspree account (free tier is fine to test) | Only needed for Route B |
| Node.js 20.19+ or 22.12+ | Only needed for Route B — https://nodejs.org (LTS) |

> **Important:** this site is pre-rendered static files. It does **not** need WordPress, PHP, a database or any server-side runtime. Any static host works.

---

# Route A — upload the ready-made site (no build)

### A1. Unzip

Unzip `rsm-roofing-live-site.zip`. You get a folder containing `index.html`, `services/`, `images/`, `assets/` and so on. **This is what gets uploaded** — not the zip itself.

### A2. Check your current host's document root

Log in to your hosting control panel (cPanel, Plesk, Hostinger, IONOS, etc.) and find the **File Manager** for `rsmroofingbristol.com`. The folder you want is usually called one of:

- `public_html`
- `www` or `httpdocs`
- `htdocs` or `web`

Anything already in there (old WordPress install, `index.php`, `wp-content`) should be **backed up and removed** before uploading, or the old site will keep loading.

### A3. Upload

Upload the **contents** of the unzipped folder into that document root, so you end up with:

```
public_html/
├── index.html
├── 404.html
├── robots.txt
├── sitemap.xml
├── assets/
├── images/
├── brand/
├── fonts/
├── services/    (contains index.html + 5 service folders)
├── our-work/
├── about/
├── reviews/
├── faqs/
├── contact/
├── quote/
├── privacy/
└── sitemap/
```

Fastest route: zip the *contents* again and use cPanel's **Upload → Extract**, or use FTP (FileZilla) / the host's drag-and-drop uploader. Uploading ~140 files by hand is slow — use the zip-extract method.

### A4. Permissions

Folders `755`, files `644`. Most hosts set this automatically; only check if pages 403.

### A5. Make clean URLs work

Each page is already a real folder with `index.html` in it (`/services/roof-repairs/index.html`), so **most hosts serve URLs like `/services/roof-repairs/` with no configuration at all**.

Check by visiting `https://rsmroofingbristol.com/services/roof-repairs/`. If that works, you're done with this step.

If your host needs a rewrite rule for the branded 404 page, create a file called `.htaccess` in the document root with:

```apache
# Send unknown paths to the branded 404 page
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /404.html [L]
</IfModule>

# Compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript image/svg+xml application/xml
</IfModule>

# Caching for hashed assets, images and fonts
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType font/woff2 "access plus 1 year"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType text/html "access plus 1 hour"
</IfModule>

# Always HTTPS (only after your SSL certificate is active)
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{HTTPS} off
  RewriteRule ^(.*)$ https://%{HTTP_HOST}/$1 [R=301,L]
</IfModule>
```

### A6. Turn on HTTPS

In cPanel look for **SSL/TLS Status** → *Run AutoSSL* (free Let's Encrypt). On other hosts it's usually under **Security → SSL**. Wait for the padlock, then add the HTTPS redirect block above.

### A7. Test

Visit each of these — all should load with no errors:

```
/                                   /reviews/
/services/                          /faqs/
/services/roof-repairs/             /contact/
/services/roof-replacement/         /quote/
/services/flat-roofing/             /privacy/
/services/fascias-soffits-gutters/  /sitemap/
/services/specialist-leadwork/      /something-that-does-not-exist  → branded 404
/our-work/
/about/
```

Then open the site on your phone and tap the fixed **Call now / Free quote** bar at the bottom.

### A8. The quote form in Route A

Without a form service, the form composes a pre-filled email to `rsmroofingbristol@outlook.com` in the visitor's email app. It works, but a fair number of people won't have a mail app configured on their phone. **For a real lead-generating site you want Route B2 (connect Formspree)** — it's a 10-minute job on top of Route A: do the build steps in B1–B4, then re-upload the `dist` folder.

---

# Route B — build from source (enables real form submissions)

### B1. Install Node.js

Download the **LTS** installer from https://nodejs.org and run it. Then confirm in a terminal:

```bash
node -v    # should print v20.19+ or v22.12+
npm -v
```

Windows: use **PowerShell** or **Command Prompt** for the commands below. Mac: **Terminal**. Node 20.19+ / 22.12+ is required by Vite 8.

### B2. Unzip and install dependencies

```bash
cd path/to/rsm-roofing-source
npm install
```

This downloads React, Vite, Tailwind and TypeScript into `node_modules/` (~145 MB, one time only).

### B3. Preview it locally

```bash
npm run dev
```

Open http://localhost:5173 — the site runs with hot reload. Click through every page, test the form's validation, the gallery filters and the before/after slider.

### B4. Connect the quote form (the important bit)

1. Sign up at **https://formspree.io** (free plan is fine to start; the free tier includes file uploads on some plans — check yours if you need the roof photo).
2. Create a **New Form**. Name it `R.S.M. Roofing website enquiries`, set the destination email to `rsmroofingbristol@outlook.com`.
3. Formspree shows you an endpoint like `https://formspree.io/f/abcdwxyz`. The **id is the last part** — `abcdwxyz`.
4. In the project folder, copy the example env file:

   ```bash
   cp .env.example .env        # Windows PowerShell: copy .env.example .env
   ```

5. Open `.env` and fill in the id:

   ```
   VITE_FORMSPREE_ID=abcdwxyz
   VITE_SITE_URL=https://rsmroofingbristol.com
   ```

6. Stop the dev server (`Ctrl + C`) and start it again so Vite picks up the new variable. Submit the form with your own details — the enquiry should arrive by email **and** the page should show the green "Thank you — your request is with us" panel. The amber "Developer note" at the bottom of the form disappears once the endpoint is set.

If you already have Formspree, Netlify Forms, a Cloudflare Worker or your own API, use `VITE_FORM_ENDPOINT` instead. Ignore `VITE_FORMSPREE_ID` if you use that.

### B5. Build the production site

```bash
npm run build
```

This runs three steps automatically: the client bundle → the server bundle → pre-rendering every route to static HTML with its own title, description, canonical, Open Graph tags and JSON-LD, then writes `sitemap.xml`, `robots.txt` and `404.html`.

Output lands in **`dist/`**.

To check the exact production build locally:

```bash
npm run serve      # http://localhost:4173
```

### B6. Upload

Upload **the contents of `dist/`** to your host's document root, exactly as in A3 — ignore `dist-ssr/` (build tooling only), `node_modules/`, `audit/` and `scripts/`.

Every time you change content later, re-run `npm run build` and re-upload `dist/`.

---

# Optional — deploy via Git instead of FTP

If you'd rather push to a repository and have the host build automatically (Netlify, Vercel, Cloudflare Pages):

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Publish / output directory | `dist` |
| Node version | `20.19` or `22.12`+ |
| Environment variables | `VITE_FORMSPREE_ID`, `VITE_SITE_URL` |

Push the **source** project (not `dist`) and add a `.gitignore` containing `node_modules`, `dist`, `dist-ssr`, `audit`, `.env`.

---

# After it's live — 20-minute launch checklist

**Search engines**
1. **Google Search Console** (search.google.com/search-console) → add `rsmroofingbristol.com` → verify (DNS or HTML file) → **Sitemaps** → submit `sitemap.xml`.
2. Do the same in **Bing Webmaster Tools**.
3. **Google Business Profile** (business.google.com) → edit your profile → set the website to `https://rsmroofingbristol.com`. This is the single biggest local-SEO win available to a Bristol roofer.

**Content & trust**
4. Swap the three images labelled **"Reference image"** (roof repairs, roofline/guttering, chimney) for R.S.M.'s own photographs. They're the `service-roof-repairs`, `service-roofline` and `service-chimney` files in `public/images/` — keep the same filenames and the site picks them up, or edit `src/data/projects.ts`.
5. Ask three recent customers for a fresh Google review — the site links straight to your Google listing from the header, footer and Reviews page.
6. Check the phone number, email and WhatsApp link by tapping them on a real phone.

**Housekeeping**
7. If your domain is *not* `rsmroofingbristol.com`, rebuild with `VITE_SITE_URL` set to the real one (canonicals and the sitemap depend on it).
8. Keep a copy of the old site until the new one has been live and verified for a week.

---

# Troubleshooting

| Symptom | Fix |
| --- | --- |
| **Blank page, unstyled content** | The `assets/` folder wasn't uploaded, or files went one level too deep (`public_html/site/index.html` instead of `public_html/index.html`). |
| **Old website still showing** | Old `index.php` / WordPress files still in the document root, or browser/host cache. Clear cache, or purge the CDN. |
| **404 on inner pages** | The page folders (`services/`, `about/`…) weren't uploaded. Re-upload with the folder structure intact. |
| **`npm install` errors about Node version** | You're on Node 18 or older. Install Node 20.19+ / 22.12+. |
| **`npm run build` fails on `tsc -b`** | Usually a half-finished edit in `src/`. Run `npx tsc -b` to see the exact file and line. |
| **Form shows the amber "Developer note"** | `VITE_FORMSPREE_ID` (or `VITE_FORM_ENDPOINT`) isn't set, or you didn't restart the dev/build after adding it. |
| **Form submits but no email arrives** | Check the Formspree dashboard's submission log first. If it's empty, the id is wrong. If it's there, check the destination address and spam folder. |
| **Photo upload fails** | Your Formspree plan may not include file uploads. The rest of the enquiry still sends. |
| **Google Map blank on Contact** | Some hosts block third-party iframes by Content-Security-Policy. Either allow `https://www.google.com` in `frame-src`, or remove the iframe — the address, phone and "Open in Maps" link all remain. |
| **Fonts look wrong** | `fonts/` folder missing. All four `.woff2` files must be uploaded. |
| **Page loads at `/services` but not `/services/`** | Harmless — both work. Canonicals use the form without the trailing slash. |

---

# Where the content lives (Route B)

| I want to change… | Edit this file |
| --- | --- |
| Phone, email, address, hours, service areas, review scores | `src/data/site.ts` |
| Services, their descriptions, detail-page copy and FAQs | `src/data/services.ts` |
| Customer reviews | `src/data/reviews.ts` |
| Gallery projects and image credits | `src/data/projects.ts` |
| FAQs and categories | `src/data/faqs.ts` |
| Page titles / descriptions / sitemap entries | `scripts/seo.mjs` |
| Colours, fonts, spacing | `src/index.css` (`@theme` block) |
| Logo | `public/brand/rsm-logo.png` (light) and `rsm-logo-light.png` (dark backgrounds) |

After any change: `npm run build`, then upload `dist/`.
