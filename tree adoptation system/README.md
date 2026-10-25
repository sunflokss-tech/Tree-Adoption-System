# Root & Ring — Tree Adoption Management System

A full-stack college project: a website where people can browse real trees,
adopt one, name it, and track it from a personal dashboard.

- **frontend/** — React + Vite single-page app
- **backend/** — Express + MongoDB (Mongoose) REST API

Each folder has its own README with setup steps. Quick start:

```bash
# Terminal 1 — backend
cd backend
npm install
cp .env.example .env      # then edit MONGO_URI / JWT_SECRET if needed
npm run seed               # loads a starter catalog of 6 trees
npm run dev                 # http://localhost:5000

# Terminal 2 — frontend
cd frontend
npm install
cp .env.example .env
npm run dev                 # http://localhost:5173
```

You'll need MongoDB running locally, or a free connection string from
MongoDB Atlas, pasted into `backend/.env` as `MONGO_URI`.

## What's included

- JWT authentication (register/login), passwords hashed with bcrypt
- Tree catalog with search, species and status filters
- Adoption flow: pick a tree, name it, choose a duration, see a live total
- "My grove" dashboard listing a user's adoptions, with cancel support
- Admin-only endpoints for adding/editing/removing trees (build an admin UI
  on top of these whenever you need one — `POST/PUT/DELETE /api/trees`)
- A distinct visual identity built around tree growth rings, not a generic
  template (see `frontend/README.md` for the design notes)

## Suggested next steps for your project report

- Add image upload for trees instead of pasting an image URL
- Add a real payment gateway (Razorpay/Stripe) in place of the demo checkout
- Generate a downloadable PDF certificate per adoption
- Build a small admin dashboard UI on top of the existing admin API routes
