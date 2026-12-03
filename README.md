# Design Portfolio with Admin Dashboard (MERN)

A public portfolio website plus a login-protected admin dashboard where you add, edit, delete and feature projects (with image upload).

**Stack:** MongoDB, Express, React (Vite), Node.js, JWT auth, bcrypt, Multer.

## Features

- Public site: hero, project grid, category filter, debounced search, project detail pages, about and contact sections
- Admin login with JWT (token stored in localStorage, sent as a Bearer header)
- Protected routes on both sides: React `ProtectedRoute` and Express `protect` middleware
- Full CRUD for projects, with cover image upload (5 MB limit, images only)
- Dashboard stats and a one-click "Featured" toggle
- Central error handling with clean JSON messages
- Responsive layout

## Folder structure

```
portfolio-mern/
├── server/
│   ├── config/db.js            MongoDB connection
│   ├── models/                 User.js, Project.js (Mongoose schemas)
│   ├── middleware/             auth.js (JWT), upload.js (Multer), error.js
│   ├── controllers/            authController.js, projectController.js
│   ├── routes/                 authRoutes.js, projectRoutes.js
│   ├── uploads/                uploaded images
│   ├── seed.js                 creates admin + sample projects
│   └── server.js               app entry point
└── client/
    └── src/
        ├── context/AuthContext.jsx   login state
        ├── components/               Navbar, Footer, ProjectCard, ProtectedRoute
        ├── pages/                    Home, ProjectDetail, Login, Dashboard, ProjectEditor, NotFound
        ├── siteConfig.js             your name, bio, skills, links (edit this!)
        ├── api.js                    axios instance with token interceptor
        └── index.css                 all styling
```

## Setup

**Requirements:** Node.js 18+ and MongoDB (local install, or a free MongoDB Atlas cluster).

```bash
# 1. Install everything
npm run install:all

# 2. Configure the server
cd server
cp .env.example .env        # on Windows: copy .env.example .env
# open .env and set MONGO_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
cd ..

# 3. Create your admin account and sample projects
npm run seed

# 4. Run (two terminals)
npm run server              # API on http://localhost:5000
npm run client              # site on http://localhost:5173
```

Open http://localhost:5173, then go to **Admin** in the navbar and sign in with the email and password from your `.env`.

**Using MongoDB Atlas:** paste your connection string into `MONGO_URI`, for example `mongodb+srv://user:pass@cluster.mongodb.net/design_portfolio`.

## Make it yours

1. Edit `client/src/siteConfig.js` with your real name, bio, skills, email and social links.
2. Log in and replace the sample projects with your own (upload covers from Figma exports).

## API reference

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/login` | Public | Returns `{ token, user }` |
| GET | `/api/auth/me` | Admin | Current user from token |
| GET | `/api/projects` | Public | List; supports `?category=`, `?search=`, `?featured=true` |
| GET | `/api/projects/:id` | Public | One project |
| POST | `/api/projects` | Admin | Create (multipart/form-data, field `image`) |
| PUT | `/api/projects/:id` | Admin | Update (same fields, all optional) |
| DELETE | `/api/projects/:id` | Admin | Delete project and its image |

## Deploying (optional, for extra marks)

- **Database:** MongoDB Atlas
- **API:** Render or Railway. Set the env vars from `.env.example`, with `CLIENT_URL` set to your frontend URL.
- **Frontend:** Vercel or Netlify. Run `npm run build` in `client`, and change the axios `baseURL` in `client/src/api.js` to your deployed API URL plus `/api`. Image paths such as `/uploads/...` will also need the API origin as a prefix.
- Note: free hosts often wipe the `uploads/` folder on restart. For a real deployment, store images in Cloudinary instead.

## Viva cheat sheet

**What is the MERN stack?** MongoDB (database), Express (backend framework), React (frontend), Node.js (runtime). The whole app is JavaScript from database to UI.

**How does authentication work here?** The user posts email and password to `/api/auth/login`. The server finds the user, compares the password with bcrypt, and returns a JWT signed with `JWT_SECRET`. React stores it in localStorage, and an axios interceptor adds it to every request as `Authorization: Bearer <token>`. The `protect` middleware verifies it before allowing create, update or delete.

**Why hash passwords?** So a leaked database doesn't reveal them. bcrypt is slow and salted on purpose. The `User` model hashes in a `pre("save")` hook, and `select: false` keeps the hash out of normal queries.

**What is middleware?** A function `(req, res, next)` that runs between the request and the final handler. Examples here: `cors`, `express.json`, `protect`, `multer`, and the error handler.

**How does image upload work?** The form sends `multipart/form-data`. Multer saves the file to `server/uploads`, and the project stores its path (`/uploads/xyz.png`). Express serves that folder statically.

**Explain the React data flow.** Pages call the API in `useEffect`, store results in `useState`, and render them. `AuthContext` shares login state across the app. React Router handles navigation, and `ProtectedRoute` redirects to `/login` when there is no user.

**Why a proxy in `vite.config.js`?** It forwards `/api` and `/uploads` to port 5000 during development, which avoids CORS issues and lets the client use relative URLs.

**What does `useEffect` with `[]` do?** It runs once after the first render, which is where the project fetches data.

**REST and CRUD mapping?** POST = Create, GET = Read, PUT = Update, DELETE = Delete, as in the API table above.

**What would you improve?** Add pagination, refresh tokens or httpOnly cookies instead of localStorage, Cloudinary image storage, input validation with Joi or Zod, and automated tests.
