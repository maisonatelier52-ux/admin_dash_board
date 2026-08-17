# Latam Chronicle — Admin Panel

A single Next.js project with a real **Express + MongoDB** backend built in
(under `/server`) that powers admin login. Everything lives in one project —
no separate frontend/backend repos to keep in sync.

```
admin-panel/
├── app/
│   ├── login/              # Public login page (no sidebar/topbar)
│   └── (dashboard)/        # Everything behind login — same URLs as before
│       ├── layout.js       # Auth guard: redirects to /login if not signed in
│       ├── page.js         # Dashboard home
│       ├── articles/, categories/, authors/, ...   # unchanged admin pages
├── components/              # Sidebar, Topbar, Modal (Topbar now shows the
│                             #   real logged-in admin + a working Logout)
├── context/
│   ├── AuthContext.js       # Login state, talks to the Express API
│   ├── DataContext.js       # Existing mock content data (unchanged)
│   └── ToastContext.js
├── apis/adminApi.js         # fetch() wrapper: attaches the JWT, handles 401s
├── lib/adminSession.js      # localStorage helpers for the token/profile
├── server/                  # Express + MongoDB API (currently: auth only)
│   ├── server.js
│   ├── config/db.js         # Mongoose connection
│   ├── models/AdminUser.js  # bcrypt-hashed password, comparePassword()
│   ├── controllers/authController.js
│   ├── middleware/adminVerify.js   # JWT check, protects routes
│   ├── routes/               # /api/auth/login, /me, /logout, /change-password
│   └── seed.js               # creates your first admin login
└── package.json              # can run frontend + backend together
```

## 1. Install everything

```bash
npm run install:all
```

(This runs `npm install` at the root for the Next.js app, and again inside
`/server` for the Express API. You can also do these separately with
`npm install` and `cd server && npm install`.)

## 2. Configure your environment

**Backend** — copy `server/.env.example` to `server/.env` and fill in:

```env
MONGO_URI=mongodb://127.0.0.1:27017/admin_panel   # or your MongoDB Atlas URI
PORT=5000
JWT_SECRET=some_long_random_string                # change this
CORS_ORIGIN=http://localhost:3000
SEED_ADMIN_EMAIL=admin@example.com
SEED_ADMIN_PASSWORD=ChangeMe123!
```

If you don't have MongoDB installed locally, the easiest option is a free
[MongoDB Atlas](https://www.mongodb.com/atlas) cluster — create one, click
"Connect", and copy the connection string into `MONGO_URI`.

**Frontend** — copy `.env.local.example` to `.env.local` at the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## 3. Create your admin login

```bash
npm run seed
```

This creates (or resets the password of) one admin user in MongoDB using the
`SEED_ADMIN_*` values from `server/.env`. Run it again any time to reset that
password.

## 4. Run it

```bash
npm run dev:all
```

This starts the Express API on `http://localhost:5000` and the Next.js admin
panel on `http://localhost:3000` at the same time. Visit
`http://localhost:3000` — you'll be redirected to `/login`. Sign in with the
email/password you seeded in step 3.

(You can also run them separately in two terminals: `npm run dev` for
Next.js, `npm run server` for the API.)

## How the login works

- `POST /api/auth/login` checks the email/password against MongoDB
  (`bcryptjs` for hashing/comparison) and returns a JWT.
- The frontend stores that JWT in `localStorage` (`lib/adminSession.js`) and
  attaches it as `Authorization: Bearer <token>` on every API call
  (`apis/adminApi.js`).
- `app/(dashboard)/layout.js` checks auth state before rendering any admin
  page and redirects to `/login` if there's no valid session; a 401 response
  from the API also bounces the user back to `/login` automatically.
- The Topbar's Logout button clears the session and calls `POST /api/auth/logout`.

## What's next

The rest of the admin panel (articles, categories, authors, media, builders,
etc.) still runs on the mock data in `context/DataContext.js` — only login is
wired to a real database so far. To connect a section for real: add a
Mongoose model + controller + router in `server/` (the `authController.js` /
`authRoutes.js` pair is a template to copy), mount it in `server/routes/index.js`,
then swap that page's calls to `context/DataContext.js` for calls through
`apis/adminApi.js` instead.

---

<details>
<summary>Original create-next-app notes</summary>

This is a [Next.js](https://nextjs.org) project bootstrapped with `create-next-app`.
Run `npm run dev` and open [http://localhost:3000](http://localhost:3000).

</details>
