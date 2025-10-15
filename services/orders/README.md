# TicketLite - Orders Service

Endpoints:

- POST /api/orders -> create order { ticketId }
- GET /api/orders -> list orders
- GET /api/orders/:id -> get order
- DELETE /api/orders/:id -> cancel order

Behavior:

- On order creation the service marks the ticket as `sold` by calling the Tickets service.

Run locally:

1. Start Tickets service first.
2. Copy `.env.example` to `.env`, install deps and start Orders service.
3. Ensure `TICKETS_SERVICE_URL` points to your Tickets service.
