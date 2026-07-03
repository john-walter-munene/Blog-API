# Blog API

A RESTful backend powering a multi-client blogging platform.

This project exposes a JSON API for blog content, authentication, and administration. It is designed around a clean separation of concerns: one API serves both a public blog client and a dedicated editor dashboard, demonstrating how a single backend can support multiple frontend applications.

Built as part of The Odin Project's Full Stack JavaScript curriculum.

---

## Overview

The Blog API provides three distinct API surfaces:

- **Authentication API** – user registration, login, JWT authentication, and account management.
- **Client API** – public blog consumption, commenting, categories, and user profile management.
- **Editor API** – administrative tools for managing posts, comments, categories, and user roles.

Authentication is implemented using Passport.js with both Local and JWT strategies. Protected routes use bearer token authentication while administrative functionality is restricted through role-based authorization.

---

## Features

### Authentication

- User registration
- User login with JWT
- Password hashing using bcrypt
- Protected routes using Passport JWT
- Password updates
- Current authenticated user endpoint

### Blog

- Create, update, publish and delete posts
- Draft support
- Rich category organization
- Public published posts
- Post comments
- Category filtering

### Administration

- Full post management
- Comment moderation
- Category management
- User management
- Role promotion (User → Admin)

---

## Architecture

The project follows a layered architecture to keep responsibilities isolated.

```
HTTP Request
      │
      ▼
Routes
      │
      ▼
Controllers
      │
      ▼
Services
      │
      ▼
Prisma ORM
      │
      ▼
PostgreSQL
```

### Responsibilities

- **Routes** define the API surface.
- **Controllers** handle HTTP requests and responses.
- **Services** contain business logic and database operations.
- **Middleware** handles authentication, authorization, and error handling.
- **Prisma** provides database access.

---

## Tech Stack

| Layer | Technology |
|--------|------------|
| Runtime | Node.js |
| Framework | Express |
| Database | PostgreSQL |
| ORM | Prisma |
| Authentication | Passport.js |
| Authorization | JWT |
| Password Hashing | bcrypt |
| API Testing | Postman |

---

## Project Structure

```
server/
│
├── controllers/
├── middleware/
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.js
│
├── routes/
├── services/
├── lib/
│   └── prisma.js
│
├── docs/
│   └── API.md
│
├── app.js
└── package.json
```

---

## Database

The application models five core entities:

- User
- Profile
- Post
- Comment
- Category

Relationships are managed through Prisma and include:

- User → Posts
- User → Comments
- User → Profile
- Post → Categories
- Post → Comments

---

## Authentication Flow

1. User registers.
2. Password is hashed before storage.
3. User logs in using Passport Local Strategy.
4. Successful authentication generates a JWT.
5. Clients send the JWT in the Authorization header.
6. Passport JWT verifies every protected request.
7. Role-based middleware authorizes administrative actions.

---

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL
- npm

---

### Installation

```bash
git clone <repository-url>

cd server

npm install
```

---

### Environment Variables

Create a `.env` file.

```env
DATABASE_URL=postgresql://...

JWT_SECRET=your-secret

JWT_EXPIRES_IN=2h

CORS_ORIGIN=http://localhost:5173
```

---

### Database

Run migrations.

```bash
npx prisma migrate dev
```

Seed the database.

```bash
npx prisma db seed
```

---

### Start the server

```bash
npm run dev
```

The API will be available at

```
http://localhost:3000
```

---

## Testing

Endpoints were tested using Postman.

A complete API reference is available in:

```
docs/API.md
```

---

## Future Improvements

- Image uploads
- Rich text editor support
- Search and pagination
- Refresh token authentication
- Email verification
- Password reset
- API validation with Zod
- Automated integration tests

---