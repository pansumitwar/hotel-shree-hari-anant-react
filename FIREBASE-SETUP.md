# Firebase setup (bookings on static hosting)

On **cPanel / static hosting**, the browser cannot write to `bookings.json` on the server. Bookings are stored in **Firebase Firestore** instead.

## 1. Create a Firebase project

1. Go to [Firebase Console](https://console.firebase.google.com).
2. **Add project** (e.g. `hotel-shree-hari-anant`).
3. Disable Google Analytics if you do not need it.

## 2. Register a web app

1. Project overview → **Web** (`</>`).
2. App nickname: `Hotel Website`.
3. Copy the `firebaseConfig` values into `.env.local` (see below).

## 3. Enable Firestore

1. **Build** → **Firestore Database** → **Create database**.
2. Start in **production mode**.
3. Choose a region close to India (e.g. `asia-south1`).

## 4. Deploy security rules

1. **Build** → **Firestore** → **Rules**.
2. Paste the contents of `firestore.rules` from this repo.
3. **Publish**.

This allows:

- **Public**: create booking documents (booking form).
- **Admin**: read/delete only when signed in with Firebase Auth.

## 5. Enable Authentication (admin)

1. **Build** → **Authentication** → **Get started**.
2. Enable **Email/Password**.
3. **Users** → **Add user** — create your admin email and a strong password.

Use this email/password on `/admin`.

## 6. Local environment file

Copy `.env.example` to `.env.local` and fill in all `VITE_FIREBASE_*` values:

```bash
VITE_SITE_URL=https://hotelshreeharianant.com
VITE_FIREBASE_API_KEY=...
# ... rest from Firebase console
```

## 7. Build and test

```bash
npm install
npm run dev
```

- Submit a test booking at `/booking`.
- Sign in at `/admin` with your Firebase admin user.
- Confirm the booking appears and can be deleted.

## Migrating old `data/bookings.json`

Firestore does not auto-import. For each booking in `data/bookings.json`, you can:

- Re-enter manually via the booking form, or
- Use Firebase Console → Firestore → **bookings** → **Add document** with the same fields (`name`, `phone`, `email`, `checkIn`, `checkOut`, `guests`, `roomType`, `createdAt`).

## Why not JSON on the server?

| Approach | Static cPanel |
|----------|----------------|
| `bookings.json` on server | Read-only from browser; **cannot save** new bookings |
| Firebase Firestore | Works from static HTML/JS |

Firebase free tier is enough for a hotel booking volume.
