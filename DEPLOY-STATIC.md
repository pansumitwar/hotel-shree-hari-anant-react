# Deploy static site to GoDaddy cPanel

Domain: **https://hotelshreeharianant.com**

No Node.js required — upload the **`dist`** folder to **`public_html`**.

---

## Part 1 — Firebase (required for bookings)

Complete **[FIREBASE-SETUP.md](./FIREBASE-SETUP.md)** first, then create `.env.local` with your Firebase keys.

---

## Part 2 — Build on your PC

```powershell
cd e:\Website\hotel-shree-hari-anant
npm install
npm run build
```

Output folder: **`dist/`** (contains `index.html`, assets, `.htaccess`, `sitemap.xml`).

Preview locally:

```powershell
npm run preview
```

---

## Part 3 — Upload to cPanel

1. GoDaddy → **Web Hosting** → **Manage** → **cPanel**.
2. **Files** → **File Manager** → open **`public_html`**.
3. **Delete or backup** old files (old `index.html`, etc.) if this is a fresh deploy.
4. Upload **everything inside `dist/`** (not the `dist` folder itself):
   - `index.html`
   - `assets/` folder
   - `.htaccess` (enable “show hidden files” in File Manager)
   - `favicon.svg`, `robots.txt`, `sitemap.xml`, `site.webmanifest`, logos
   - `videos/` if you have room tour videos in `public/videos/`

### ZIP method

1. Zip the **contents** of `dist` → `site-static.zip`.
2. Upload to `public_html` → **Extract**.

---

## Part 4 — Domain & SSL

1. Domain DNS → points to this hosting.
2. cPanel → **SSL/TLS** → enable certificate for `hotelshreeharianant.com`.
3. **Redirects**: `www` → non-www (301) to match `VITE_SITE_URL`.

---

## Part 5 — Test

| URL | Check |
|-----|--------|
| https://hotelshreeharianant.com/ | Home loads |
| https://hotelshreeharianant.com/booking | Form submits |
| https://hotelshreeharianant.com/admin | Firebase login + bookings list |
| https://hotelshreeharianant.com/rooms | Direct link works (SPA routing) |
| https://hotelshreeharianant.com/sitemap.xml | XML sitemap (not 404/500) |
| https://hotelshreeharianant.com/robots.txt | Lists sitemap URL |

If `/rooms` shows 404, `.htaccess` is missing or `mod_rewrite` is off — contact GoDaddy support.

---

## Part 6 — Google Search (required for search results)

Deploying the site does **not** automatically list it on Google. After each production build and upload:

1. Open [Google Search Console](https://search.google.com/search-console).
2. Add property **https://hotelshreeharianant.com** (URL prefix).
3. Verify ownership:
   - Copy the `content` value from the HTML meta tag Google gives you.
   - Add to `.env.local`: `VITE_GOOGLE_SITE_VERIFICATION=that_value`
   - Run `npm run build` and re-upload `dist/`.
4. In Search Console → **Sitemaps** → submit: `https://hotelshreeharianant.com/sitemap.xml`
5. Use **URL inspection** → enter your homepage → **Request indexing**.

Indexing usually takes **several days to a few weeks** for a new domain. Also create or claim your [Google Business Profile](https://business.google.com) for “Hotel Shree Hari Anant, Badrinath” — that helps local searches.

Search tips: people often search **“hotel shree hari anant badrinath”** or **“hotel near badrinath temple”**; your page titles and descriptions already target those phrases.

---

## Updates later

1. Change code on PC.
2. `npm run build`
3. Upload new `dist` files (overwrite `assets/`, `index.html`).

Do not delete Firebase data when updating the site.

---

## `.htaccess` (SPA routing)

Already included in `public/.htaccess` and copied to `dist`. It sends all routes to `index.html` so React Router works.
