# Blog API

Base URL

```
http://localhost:3000
```

---

## Authentication

### Register

**POST** `/auth/register`

Request

```json
{
    "email": "user@example.com",
    "name": "John Doe",
    "password": "password123"
}
```

Response `201`

```json
{
    "message": "User registered successfully.",
    "user": {}
}
```

---

### Login

**POST** `/auth/login`

Request

```json
{
    "email": "user@example.com",
    "password": "password123"
}
```

Response `200`

```json
{
    "message": "Login successful.",
    "token": "<jwt>",
    "user": {}
}
```

---

### Logout

**POST** `/auth/logout`

Response

```json
{
    "message": "Logout successful."
}
```

---

### Current User

**GET** `/auth/me`

Authorization

```
Bearer <jwt>
```

---

### Update Password

**PATCH** `/auth/password`

Authorization required.

Request

```json
{
    "currentPassword": "oldpassword",
    "newPassword": "newpassword"
}
```

---

# Public API

## Posts

### List Posts

**GET** `/posts`

Returns published posts.

---

### Get Post

**GET** `/posts/:postId`

Returns a published post.

---

## Comments

### List Comments

**GET** `/posts/:postId/comments`

---

### Create Comment

**POST** `/posts/:postId/comments`

Authorization required.

```json
{
    "content": "Great article!"
}
```

---

## Categories

### List Categories

**GET** `/categories`

---

### Posts By Category

**GET** `/categories/:categoryId/posts`

---

## Current User

Authorization required.

### Profile

```
GET    /users/me
PATCH  /users/me

GET    /users/me/profile
PATCH  /users/me/profile
```

---

# Editor API

All editor endpoints require:

- Valid JWT
- ADMIN role

---

## Posts

```
POST   /editor/posts

GET    /editor/posts/manage
GET    /editor/posts/manage/:postId

PATCH  /editor/posts/:postId
DELETE /editor/posts/:postId

PATCH  /editor/posts/:postId/publish
PATCH  /editor/posts/:postId/unpublish
```

---

## Comments

```
GET    /editor/comments
DELETE /editor/comments/:commentId
```

---

## Categories

```
POST   /editor/categories
GET    /editor/categories/manage
PATCH  /editor/categories/:categoryId
DELETE /editor/categories/:categoryId
```

---

## Users

```
GET    /editor/users
PATCH  /editor/users/:userId/role
```

---

## Authentication

Protected endpoints require

```
Authorization: Bearer <jwt>
```

---

## Roles

USER

- Read published posts
- Comment on posts
- Manage own account
- Manage own profile

ADMIN

- Full editor access
- Manage posts
- Manage comments
- Manage categories
- Manage users