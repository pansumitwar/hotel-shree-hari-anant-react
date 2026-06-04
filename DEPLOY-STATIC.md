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

If `/rooms` shows 404, `.htaccess` is missing or `mod_rewrite` is off — contact GoDaddy support.

---

## Updates later

1. Change code on PC.
2. `npm run build`
3. Upload new `dist` files (overwrite `assets/`, `index.html`).

Do not delete Firebase data when updating the site.

---

## `.htaccess` (SPA routing)

Already included in `public/.htaccess` and copied to `dist`. It sends all routes to `index.html` so React Router works.
