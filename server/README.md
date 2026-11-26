# Product API

Small Express and PostgreSQL API for the product manager.

## Run locally

1. Create a PostgreSQL database named `product_management`.
2. Copy `.env.example` to `.env` and set your PostgreSQL password.
3. Run `npm install`.
4. Run `npm run db:push` to create the table from `prisma/schema.prisma`.
5. Run `npm run dev`.

The API starts on port 5000. The React app uses `http://localhost:5000/api` as its API base URL.

## Routes

- `GET /api/products` - list products
- `GET /api/products/:id` - get one product
- `POST /api/products` - create a product
- `PUT /api/products/:id` - update a product
- `DELETE /api/products/:id` - delete a product

Product requests use `name`, `description`, `price`, `quantity`, and `category`. The name is required; price and quantity must be zero or more.

Prisma is used for database access. The database model is in `prisma/schema.prisma`.
