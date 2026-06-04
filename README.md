# Hotel Shree Hari Anant — React (static)

Standalone **React + Vite** version of the hotel website. Deploy to GoDaddy cPanel **without Node.js**.

**Folder:** `e:\Website\hotel-shree-hari-anant-react`  
**Original Next.js project:** `e:\Website\hotel-shree-hari-anant` (unchanged)

## Quick start

```bash
cd e:\Website\hotel-shree-hari-anant-react
npm install
cp .env.example .env.local
# Add Firebase keys — see FIREBASE-SETUP.md
npm run dev
```

http://localhost:5173

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Local development |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview production build |

## Bookings

Firebase Firestore + Firebase Auth for admin. Static hosting cannot use `bookings.json` on the server.

- [FIREBASE-SETUP.md](./FIREBASE-SETUP.md)
- [DEPLOY-STATIC.md](./DEPLOY-STATIC.md) — upload `dist/` to `public_html`

## Domain

https://hotelshreeharianant.com — set `VITE_SITE_URL` in `.env.local`
