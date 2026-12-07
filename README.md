# Shared PWA — Backend

REST API for a **Progressive Web App with role-based access and Web Push notifications**.
It authenticates users with JWT, stores push subscriptions in PostgreSQL and delivers
notifications to specific users or roles through the Web Push protocol (VAPID).

Frontend: [shared-pwa-frontend](https://github.com/music1991/shared-pwa-frontend)

## Tech stack

- **Node.js + Express 5** (ES modules)
- **PostgreSQL** (Neon) with `pg`
- **JWT** authentication (`jsonwebtoken`) and password hashing with `bcrypt`
- **Web Push** (`web-push`, VAPID keys)
- `helmet`, `cors` and `morgan` for security headers, CORS and request logging

## Architecture

Modular structure: each feature owns its routes, controller, service and repository.

```
src/
├── config/        # database pool and Web Push configuration
├── db/            # schema.sql and seed script
├── middlewares/   # auth (JWT), role guard, 404 and error handler
├── modules/
│   ├── auth/          # login and current user
│   ├── users/         # user listing (admin / employee)
│   ├── push/          # VAPID public key and push subscriptions
│   └── notifications/ # send, list and mark notifications as read
├── routes/        # API router
└── utils/         # AppError, JWT, bcrypt and response helpers
```

## API

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/health` | — | Health check |
| POST | `/api/auth/login` | — | Log in and get a JWT |
| GET | `/api/auth/me` | JWT | Current user |
| GET | `/api/users` | JWT (admin, employee) | List users |
| GET | `/api/push/public-key` | — | VAPID public key for the client |
| POST | `/api/push/subscribe` | JWT | Save the browser's push subscription |
| POST | `/api/notifications/send` | JWT (admin) | Send a notification to users |
| GET | `/api/notifications/me` | JWT | List my notifications |
| PATCH | `/api/notifications/me/:notificationId/read` | JWT | Mark a notification as read |

## Getting started

Requirements: Node.js 20+ and a PostgreSQL database.

```bash
npm install
cp .env.example .env        # fill in your own values
npx web-push generate-vapid-keys   # paste the keys into .env
psql "$DATABASE_URL" -f src/db/schema.sql
npm run seed                # creates demo users
npm run dev
```

### Environment variables

| Variable | Description |
|---|---|
| `PORT` | HTTP port (default `3000`) |
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret used to sign JWTs |
| `VAPID_PUBLIC_KEY` / `VAPID_PRIVATE_KEY` | Web Push keys |
| `VAPID_SUBJECT` | Contact for the push service (`mailto:...`) |

Secrets are read from environment variables only; `.env` is git-ignored.
