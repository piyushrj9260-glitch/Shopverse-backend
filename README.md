# ShopVerse Backend

A beginner-friendly REST API for an e-commerce application, built with Node.js, Express and MongoDB.

## Features

- User registration, login, logout and current-user endpoint
- Password hashing with bcrypt
- JWT authentication via HTTP-only cookie or Bearer token
- Role-based access control for admin product management
- Product search, category and price filters, pagination
- Centralized error handling, request logging, Helmet, CORS and rate limiting

## Requirements

- Node.js 18+
- MongoDB local instance or MongoDB Atlas

## Setup

1. Clone this repository.
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env`.
4. Set `MONGODB_URI`, a long random `JWT_SECRET`, and your frontend `CLIENT_URL`.
5. Start the development server: `npm run dev`

The API runs at `http://localhost:5000` by default. Health check: `GET /api/health`.

## API

### Authentication

| Method | Endpoint | Access |
| --- | --- | --- |
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |
| POST | /api/auth/logout | Public |
| GET | /api/auth/me | Authenticated |

Register body: `{ "name": "Asha", "email": "asha@example.com", "password": "at-least-8-chars" }`

Login body: `{ "email": "asha@example.com", "password": "at-least-8-chars" }`

### Products

| Method | Endpoint | Access |
| --- | --- | --- |
| GET | /api/products | Public |
| GET | /api/products/:id | Public |
| POST | /api/products | Admin |
| PATCH | /api/products/:id | Admin |
| DELETE | /api/products/:id | Admin |

List query parameters: `search`, `category`, `minPrice`, `maxPrice`, `page`, `limit`.

Product body example:

```json
{
  "name": "Wireless Headphones",
  "description": "Over-ear Bluetooth headphones",
  "price": 2499,
  "category": "Electronics",
  "image": "https://example.com/headphones.jpg",
  "stock": 25
}
```

For protected routes, send the login token as an HTTP-only cookie (automatically set by the API) or in the `Authorization: Bearer <token>` header.

## Admin access

Public registration always creates a regular `user`. To create the first admin, update that user's `role` to `admin` directly in your trusted MongoDB administration environment. Never expose an unauthenticated role-changing endpoint.

## Project structure

```
src/
  app.js
  config/db.js
  controllers/
  middleware/
  models/
  routes/
  utils/
server.js
```

## Notes

- Do not commit your real `.env` file or JWT secret.
- Configure your frontend origin in `CLIENT_URL`.
- In production, use HTTPS so secure cookies can be enabled.
- Validate and sanitize any additional fields you introduce before accepting them from clients.

## License

MIT
