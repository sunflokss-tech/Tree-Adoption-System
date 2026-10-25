# Root & Ring - Frontend

React (Vite) frontend for the Tree Adoption Management System.

## Setup

1. Install dependencies:
   ```
   npm install
   ```
2. Copy `.env.example` to `.env`:
   ```
   cp .env.example .env
   ```
   By default it points to `http://localhost:5000/api` - update `VITE_API_URL`
   if your backend runs elsewhere.
3. Start the dev server:
   ```
   npm run dev
   ```
   The app runs at `http://localhost:5173`. Make sure the backend server
   (see `../backend/README.md`) is running and seeded so the catalog isn't empty.

## Folder structure

```
src/
  api/                axios instance + one file per resource (auth, trees, adoptions)
  context/AuthContext.jsx   login/register/logout state, persisted to localStorage
  components/         Navbar, Footer, TreeCard, RingStat, Loader, ProtectedRoute
  pages/              one file (+ matching .css) per route
  styles/theme.css    design tokens: colors, type, spacing, shared component classes
  App.jsx             route definitions
  main.jsx            app entry point
```

## Pages

| Route            | Page            | Notes                              |
|-------------------|-----------------|--------------------------------------|
| /                  | Home            | Hero, impact rings, featured trees   |
| /trees              | Trees           | Search + species/status filters      |
| /trees/:id           | TreeDetail      | Full details for one tree            |
| /adopt/:id (auth)     | Adopt           | Adoption form + order summary        |
| /dashboard (auth)      | Dashboard       | "My grove" - the user's adoptions    |
| /login, /register       | Login, Register | Auth forms                          |
| /about                   | About           | Mission and values                   |
| /contact                  | Contact         | Contact form (prototype, not wired to email yet) |

## Design notes

The visual identity ("Root & Ring") uses a tree's growth rings as its core
motif - the `RingStat` component and the hero illustration both draw concentric
rings rather than generic bar/donut charts. Colors are forest greens, bark
browns and a warm amber accent; type pairs Fraunces (display) with Manrope (UI).
Edit `src/styles/theme.css` to retheme the whole site from one place.
