# TicketLite - Auth Service

Endpoints:

- POST /api/auth/signup -> { name, email, password }
- POST /api/auth/login -> { email, password }
- GET /api/auth/current -> (protected) returns user info

Run locally:

1. Copy `.env.example` to `.env` and set values.
2. Start MongoDB and point `MONGO_URI` to the auth DB.
3. Install deps: `pnpm install` or `npm install` inside `services/auth`.
4. Start: `npm start` (or `npm run dev`).

Notes:

- JWT is set in an HTTP-only cookie named by `COOKIE_NAME`.
- Passwords are hashed with bcrypt.
