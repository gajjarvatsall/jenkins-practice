# TicketLite Microservices

This workspace contains four independent Node.js microservices (plain JavaScript, Express + Mongoose):

- services/auth (Auth service, JWT auth + httpOnly cookie)
- services/tickets (Ticket CRUD)
- services/orders (Create orders and mark tickets sold)
- services/payments (Static payment confirmation)

Each service owns its own MongoDB connection string (set via `.env`).

General run steps for a service:

1. cd services/<service>
2. copy `.env.example` -> `.env` and edit values
3. install dependencies: `pnpm install` or `npm install`
4. start: `npm start`

Order to run locally for full flow:

1. Start MongoDB and create databases or use default URIs in `.env.example`.
2. Start Tickets service (port 4002).
3. Start Auth service (port 4001).
4. Start Orders service (port 4003) — it contacts Tickets service to mark tickets sold.
5. Start Payments service (port 4004).

If you want, I can add docker-compose to orchestrate the services and MongoDB instances.
