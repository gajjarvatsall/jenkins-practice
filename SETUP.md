# TicketLite - Setup

Quick local setup using Docker for MongoDB:

1. Start MongoDB instances for each service:
   docker-compose up -d

2. For each service, copy `.env.example` to `.env`, then install deps and start:

   cd services/auth
   pnpm install
   cp .env.example .env
   pnpm dev

   cd services/tickets
   pnpm install
   cp .env.example .env
   pnpm dev

   cd services/orders
   pnpm install
   cp .env.example .env
   pnpm dev

   cd services/payments
   pnpm install
   cp .env.example .env
   pnpm dev

Notes:

- Auth service listens on 4001 (default), Tickets on 4002, Orders on 4003, Payments on 4004.
- Each service uses its own MongoDB connection string and DB.
- Orders service expects Tickets service to be running (it calls the Tickets API).
