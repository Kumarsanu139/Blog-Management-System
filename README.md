# Blog Management System

A full-stack blog platform where administrators create users, users log in and
manage their own posts, and everyone can read and comment on posts. Users can
only modify content they authored.

**Stack**

- **Backend:** Django 5.2, Django REST Framework, SimpleJWT (JWT auth), SQLite (default)
- **Frontend:** React 18 + Vite, React Router, Axios

---

## Features

- Admin-only user creation (via API and Django admin)
- JWT authentication (access + refresh tokens, auto-refresh on the frontend)
- Create / read / update / delete blog posts
- Read posts from all users
- Add, edit, and delete comments
- Object-level authorization — users can only edit or delete their own posts and comments
- Server-side validation and pagination

---

## Project Structure

```
blog-management-system/
├── backend/
│   ├── config/            # Django project (settings, root urls)
│   ├── accounts/          # User listing/creation, current-user endpoint, permissions
│   ├── blog/              # Post & Comment models, serializers, views, permissions
│   │   └── management/    # seed_demo command
│   ├── manage.py
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── api/           # Axios client with JWT interceptor
│   │   ├── context/       # Auth context/provider
│   │   ├── components/    # Navbar, PrivateRoute, CommentSection
│   │   └── pages/         # Login, PostList, PostDetail, PostForm, AdminUsers
│   ├── package.json
│   └── .env.example
└── README.md
```

---

## Backend Setup

> Requires **Python 3.10+**.

```bash
cd backend

# 1. Create and activate a virtual environment
python -m venv venv
source venv/bin/activate          # Windows: venv\Scripts\activate

# 2. Install dependencies
pip install -r requirements.txt

# 3. (Optional) create your env file
cp .env.example .env              # Windows: copy .env.example .env

# 4. Apply migrations
python manage.py migrate

# 5a. Quick start — seed demo users, posts, and comments
python manage.py seed_demo

# 5b. OR create your own admin instead of seeding
python manage.py createsuperuser

# 6. Run the server
python manage.py runserver
```

Backend runs at **http://127.0.0.1:8000**.

**Demo accounts created by `seed_demo`:**

| Role  | Username | Password    |
|-------|----------|-------------|
| Admin | `admin`  | `admin123`  |
| User  | `alice`  | `password123` |
| User  | `bob`    | `password123` |

Django admin panel: **http://127.0.0.1:8000/admin/**

### Switching to PostgreSQL (optional)

SQLite is the default and needs no setup. To use PostgreSQL, uncomment the
`DB_*` variables in `.env` and re-run `python manage.py migrate`.

---

## Frontend Setup

> Requires **Node.js 18+**.

```bash
cd frontend

# 1. Install dependencies
npm install

# 2. (Optional) point the app at a different API URL
cp .env.example .env              # default already targets http://127.0.0.1:8000/api

# 3. Start the dev server
npm run dev
```

Frontend runs at **http://localhost:5173**.

Log in with one of the demo accounts above. Log in as `admin` to see the
**Manage Users** page for creating new users.

---

## API Reference

Base URL: `http://127.0.0.1:8000/api`

| Method | Endpoint                        | Auth        | Description                          |
|--------|---------------------------------|-------------|--------------------------------------|
| POST   | `/auth/login/`                  | Public      | Obtain access + refresh tokens       |
| POST   | `/auth/refresh/`                | Public      | Refresh an access token              |
| GET    | `/accounts/me/`                 | User        | Current user profile                 |
| GET    | `/accounts/users/`              | Admin       | List users                           |
| POST   | `/accounts/users/`              | Admin       | Create a user                        |
| GET    | `/posts/`                       | User        | List all posts (paginated)           |
| POST   | `/posts/`                       | User        | Create a post                        |
| GET    | `/posts/{id}/`                  | User        | Post detail with comments            |
| PUT/PATCH | `/posts/{id}/`               | Author      | Update own post                      |
| DELETE | `/posts/{id}/`                  | Author      | Delete own post                      |
| GET    | `/posts/{id}/comments/`         | User        | List comments on a post              |
| POST   | `/posts/{id}/comments/`         | User        | Add a comment                        |
| PUT/PATCH | `/comments/{id}/`            | Author      | Update own comment                   |
| DELETE | `/comments/{id}/`               | Author      | Delete own comment                   |

**Auth header:** `Authorization: Bearer <access_token>`

### Example: log in and create a post

```bash
# Login
curl -X POST http://127.0.0.1:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{"username":"alice","password":"password123"}'

# Create a post (replace <TOKEN>)
curl -X POST http://127.0.0.1:8000/api/posts/ \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"title":"My first post","content":"Hello world"}'
```

---

## Authorization Model

- All post/comment endpoints require authentication.
- Any authenticated user can **read** any post or comment.
- Only the **author** can update or delete a given post or comment
  (enforced by the `IsAuthorOrReadOnly` object-level permission).
- Only **staff/admin** users can list or create users
  (enforced by the `IsAdminUser` permission).

---

## Notes

- Access tokens expire after 60 minutes; the frontend automatically refreshes
  them using the refresh token and only redirects to login when the refresh
  also fails.
- `db.sqlite3` is created on first `migrate` and is intentionally excluded from
  version control.
- This work Only on LocalHost since its a Demo Version



  Developed by Kumarsanu
