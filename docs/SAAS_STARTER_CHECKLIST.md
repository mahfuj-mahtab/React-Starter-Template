# SaaS starter template checklist (single-tenant)

Use this as a feature/module checklist when building a reusable starter.

## Product basics

- Landing pages (home, pricing, docs, changelog)
- App shell (layout, navigation, loading states, empty states)
- Account area (profile, password, security, notifications)
- Admin panel (user management, audit logs, app settings)

## Auth & access control

- Email/password auth (login, register, forgot/reset password)
- Session bootstrap (`GET /me`)
- Access token storage + refresh flow (interceptors)
- Route guards (authenticated routes, admin-only routes)
- Authorization model (roles/permissions, feature flags)
- Secure logout (server revoke optional, client clear always)

## API layer

- Central API client (base URL, headers, timeouts)
- Request/response interceptors (auth, refresh, error normalization)
- API modules per domain (`auth`, `users`, `billing`, `files`, etc.)
- Query caching/invalidation (TanStack Query)
- Upload helper (multipart/form-data) (optional)
- Pagination/sorting/search helpers (optional)

## State/store

- Auth store (tokens, user, bootstrap, logout)
- UI store (theme, sidebar state, toasts/modals) (optional)
- Feature flags (toggle UI without redeploy) (optional)

## Admin panel (single-tenant)

- Dashboard cards + health indicators
- Users list + search + roles (admin, member)
- Audit logs (actor, action, target, timestamp)
- App settings (maintenance mode, email settings, toggles)
- Optional: job queue monitor, webhooks viewer

## Billing (optional but common)

- Plans, subscriptions, invoices
- Checkout + customer portal (Stripe/Paddle)
- Usage metering (if usage-based)
- Proration/cancellation flows
- Billing webhooks (server-side)

## Notifications & email

- Transactional email templates (verification, reset, invoices)
- In-app toasts + activity feed (optional)
- Webhook/event bus (server-side) (optional)

## Files & media (optional)

- Avatar upload + file validation
- Storage provider integration (S3/R2/GCS)
- Signed URLs for download

## Security & compliance

- CSRF strategy (if cookie sessions)
- Password policy + rate limiting + lockout
- 2FA (TOTP) (optional)
- Audit trail for admin actions
- Content security policy (CSP) (optional)
- Secrets management + env validation

## Observability

- Centralized error boundary + error page
- Client logging (Sentry/LogRocket) (optional)
- Server logs + request IDs
- Health checks (server-side)

## DX / tooling

- Lint + format config
- Env example files + README
- Mock API / MSW for local dev (optional)
- CI (lint/build/test)
- Deploy scripts (Vercel/Netlify + backend hosting) (optional)
