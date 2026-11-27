# Product API

Small Express and PostgreSQL API for the product manager.

## Run locally

1. Create a PostgreSQL database named `product_management`.
2. Copy `.env.example` to `.env` and set your PostgreSQL password.
3. Run `npm install`.
4. Run `npm run db:migrate` to apply the checked-in Prisma migrations.
5. Run `npm run dev`.

The API starts on port 5000. The React app uses `http://localhost:5000/api` as its API base URL.

## Routes

- `GET /api/products` - list products
- `GET /api/products/:id` - get one product
- `POST /api/products` - create a product
- `PUT /api/products/:id` - update a product
- `DELETE /api/products/:id` - delete a product

Product requests use `name`, `description`, `price`, `quantity`, and `category`. The name and category are required; category accepts letters and spaces only; price and quantity must be greater than zero.

Prisma is used for database access. The database model is in `prisma/schema.prisma`, and versioned SQL migrations are in `prisma/migrations`.

For production or automated deployments, use `npm run db:deploy` to apply committed migrations without creating new ones.

If the database already has the `products` table from the earlier `db:push` setup, baseline the existing schema before running migrations:

```bash
npx prisma migrate resolve --applied 20261127090000_init
```
