# React SaaS Starter (JSX, single-tenant)

This is a React (Vite) starter template for building single-tenant SaaS products with:

- Authentication (login/register/forgot/reset, `/me` bootstrap)
- Admin panel shell (sidebar + protected routes)
- API client with interceptors + refresh token flow
- Global auth store (Redux Toolkit) + request caching (TanStack Query)
- Basic UI kit + Tailwind CSS

## Quick start

```bash
npm i
npm run dev
```

## State management

- Redux store: `src/store/store.js`
- Auth slice: `src/store/slices/authSlice.js`
- Auth thunks (bootstrap/login/logout): `src/store/thunks/authThunks.js`

## Required backend endpoints

Set `VITE_API_BASE_URL` (see `.env.example`), then implement these endpoints:

- `POST /auth/login` -> `{ accessToken, refreshToken, user }`
- `POST /auth/register` -> `{ accessToken, refreshToken, user }` (optional)
- `POST /auth/refresh` -> `{ accessToken, refreshToken? }`
- `POST /auth/logout` (optional)
- `GET /me` -> `{ user }` (or the user object)

See `docs/API_CONTRACT.md` for example request/response payloads.

Admin examples (optional):

- `GET /admin/users`
- `PATCH /admin/users/:id`
- `GET /admin/audit-logs`

## Routing

- Public: `/login`, `/register`, `/forgot-password`, `/reset-password`
- App: `/app/*` (requires auth)
- Admin: `/admin/*` (requires `user.isAdmin === true`)

## Checklist

See `docs/SAAS_STARTER_CHECKLIST.md` for a complete “what to include in a starter” list.
