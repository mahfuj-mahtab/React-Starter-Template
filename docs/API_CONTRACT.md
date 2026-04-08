# API contract (expected by this frontend)

This starter is backend-agnostic, but it assumes these endpoints and response shapes.

Set base URL via `VITE_API_BASE_URL`.

## Auth

### `POST /auth/login`

Request:

```json
{ "email": "user@example.com", "password": "secret" }
```

Response:

```json
{
  "accessToken": "jwt-or-opaque",
  "refreshToken": "jwt-or-opaque",
  "user": { "id": "u_123", "name": "User", "email": "user@example.com", "isAdmin": false }
}
```

### `POST /auth/register` (optional)

Request:

```json
{ "name": "User", "email": "user@example.com", "password": "secret" }
```

Response: same as login.

### `POST /auth/refresh`

Request:

```json
{ "refreshToken": "jwt-or-opaque" }
```

Response:

```json
{ "accessToken": "new-token", "refreshToken": "optional-new-refresh-token" }
```

### `POST /auth/logout` (optional)

No body required. Can revoke refresh token server-side.

### `GET /me`

Response:

```json
{ "user": { "id": "u_123", "name": "User", "email": "user@example.com", "isAdmin": false } }
```

The frontend also accepts the raw user object as the response.

## Admin (optional)

### `GET /admin/users`

Response:

```json
{ "users": [{ "id": "u_123", "name": "User", "email": "user@example.com", "isAdmin": false }] }
```

The frontend also accepts a raw array as the response.

### `GET /admin/audit-logs`

Response:

```json
{
  "logs": [
    {
      "id": "a_1",
      "action": "USER_UPDATED",
      "actorEmail": "admin@example.com",
      "createdAt": "2026-04-07T00:00:00Z"
    }
  ]
}
```

The frontend also accepts a raw array as the response.

### `GET /admin/settings` / `PUT /admin/settings`

Suggested shape:

```json
{ "settings": { "supportEmail": "support@example.com", "maintenanceMode": false } }
```
