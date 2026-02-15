# Book API

A REST API for managing books, built with Express.js and TypeScript. Uses PostgreSQL for storage and JWT for authentication.

## Tech Stack

- Express.js + TypeScript
- PostgreSQL 17
- JWT (jsonwebtoken) for auth
- bcrypt for password hashing
- Zod for request validation

## Project Structure

```
src/
  controllers/    # Route handlers
  services/       # Business logic
  repositories/   # Database queries
  routes/         # Route definitions
  models/         # Type definitions
  middlewares/     # Auth, validation, error handling, logging
  db/             # Database connection
  validators/     # Zod schemas
  errors/         # Custom error classes
  utils/          # Helpers
```

## Getting Started

### Prerequisites

- Node.js
- Docker (for PostgreSQL)

### Setup

```bash
npm install
npm run dev
```

`npm run dev` starts the PostgreSQL container via Docker Compose and runs the app on port 8000.

### Other Scripts

```bash
npm run build    # Compile TypeScript
npm run start    # Build and run
```

## API Endpoints

### Auth

| Method | Endpoint    | Description       |
|--------|-------------|-------------------|
| POST   | /register   | Create an account |
| POST   | /login      | Get a JWT token   |

### Books

| Method | Endpoint    | Auth     | Description              |
|--------|-------------|----------|--------------------------|
| GET    | /books      | No       | List books (paginated)   |
| GET    | /books/:id  | No       | Get a book by ID         |
| POST   | /books      | Required | Create a book            |
| PUT    | /books/:id  | Required | Replace a book           |
| PATCH  | /books/:id  | No       | Partially update a book  |
| DELETE | /books/:id  | Admin    | Delete a book            |

**Pagination query params:** `page` (default 1), `size` (default 10, max 50)

**Auth header:** `Authorization: Bearer <token>`

## Database

PostgreSQL with three tables:

- **users** - id, email, password, role (USER/ADMIN)
- **books** - id, title, author
- **deleted_books** - audit log for deleted books

The database is initialized automatically via `init.sql` when the Docker container starts.
