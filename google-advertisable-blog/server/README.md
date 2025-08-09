# Server

Setup
- Copy `.env.example` to `.env` and fill values
- Install deps: `npm i`
- Run dev: `npm run dev`

API base: `/api`

Auth:
- POST `/api/auth/register`
- POST `/api/auth/login`
- POST `/api/auth/logout`
- GET `/api/auth/me`

Posts:
- CRUD `/api/posts`

Admin:
- POST `/api/admin/:id/(approve|reject|visibility)`