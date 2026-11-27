# Product API

Small Express and PostgreSQL API for the product manager.

## Run locally

1. Create a PostgreSQL database named `product_management`.
2. Copy `.env.example` to `.env` and set your PostgreSQL password.
3. Run `npm install`.
4. Run `npm run db:migrate` to apply the checked-in Prisma migrations.
5. Run `npm run dev`.

The API starts on port 5000. The React app uses `http://localhost:5000/api/v1` as its API base URL.

## Routes

- `GET /api/v1/products` - list products
- `GET /api/v1/products/:id` - get one product
- `POST /api/v1/products` - create a product
- `PUT /api/v1/products/:id` - update a product
- `DELETE /api/v1/products/:id` - delete a product

Product requests use `name`, `description`, `price`, `quantity`, and `category`.
Prisma ORM is used for database access.

Product endpoints are organized under `src/modules/product`, with routes, controllers, services, repositories, and request validation separated by responsibility. The versioned API router is in `src/routes/v1.routes.ts`.

For deployments, use `npm run db:deploy` to apply committed migrations without creating new ones.

If the database already has the `products` table from the earlier `db:push` setup, baseline the existing schema before running migrations:

```bash
npx prisma migrate resolve --applied 20261127090000_init
```
