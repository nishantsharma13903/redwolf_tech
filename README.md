# Product Management System

A small product management app built with React, TypeScript, Express, Prisma, and PostgreSQL. It supports listing, searching, creating, viewing, editing, and deleting products.

## Requirements

- Node.js and npm
- Docker Desktop with Docker Compose

## Setup

### 1. Set up the database and backend

Start PostgreSQL from the project root:

```bash
docker compose up -d
```

In `server`, copy `.env.example` to `.env`. For the Docker database above, set:

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5433/product_management
```

Install dependencies, apply the Prisma migration, and start the backend:

```bash
cd server
npm install
npm run db:migrate
npm run dev
```

The API runs at `http://localhost:5000`. The Prisma model is in [server/prisma/schema.prisma](server/prisma/schema.prisma).

### 2. Set up the frontend

In another terminal, open `web`, install dependencies, and start Vite:

```bash
cd web
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`. Set `VITE_API_BASE_URL=http://localhost:5000/api/v1` in `web/.env`.

For a fresh checkout, copy `web/.env.example` to `web/.env` before starting Vite.

## API routes

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/v1/products` | Get all products |
| GET | `/api/v1/products/:id` | Get one product |
| POST | `/api/v1/products` | Create a product |
| PUT | `/api/v1/products/:id` | Update a product |
| DELETE | `/api/v1/products/:id` | Delete a product |

## Checks

Run the frontend build from `web`:

```bash
npm run build
```

Run the backend build from `server`:

```bash
npm run build
```

## Notes

- Product search filters the loaded product list by name in the frontend.
- Database changes are versioned in `server/prisma/migrations`; run `npm run db:migrate` locally and `npm run db:deploy` to apply committed migrations.
- Stop the database with `docker compose down`. The database data stays in a named Docker volume; remove it with `docker compose down -v` if you want a fresh database.
- Screenshots of the running application can be added here once the app is running with a configured database.
