# TicketLite - Tickets Service

Endpoints:

- GET /api/tickets -> list tickets
- POST /api/tickets -> create ticket (protected)
- GET /api/tickets/:id -> get ticket
- PUT /api/tickets/:id -> update ticket (protected)
- DELETE /api/tickets/:id -> delete ticket (protected)

Run locally:

1. Copy `.env.example` to `.env` and set values.
2. Start MongoDB and use the `ticketlite-tickets` DB.
3. Install deps in `services/tickets` and run `npm start`.

Notes:

- For protected routes, plug in the Auth service JWT verification middleware or mock by accepting a header/cookie.
