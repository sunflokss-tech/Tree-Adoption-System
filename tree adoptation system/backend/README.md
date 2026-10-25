# Tree Adoption Management System - Backend

Express + MongoDB (Mongoose) REST API that powers the Tree Adoption Management System.

## Setup

1. Install dependencies:
   ```
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in your values:
   ```
   cp .env.example .env
   ```
   You need a running MongoDB instance - either local (`mongodb://127.0.0.1:27017/tree_adoption_db`)
   or a free cluster from MongoDB Atlas.
3. Seed the database with starter data:
   ```
   npm run seed            # 6 sample trees
   npm run seed:saplings   # 5 sample saplings
   ```
4. Start the server:
   ```
   npm run dev
   ```
   The API runs at `http://localhost:5000` by default.

## Folder structure

```
backend/
  config/env.js           Loads .env - imported FIRST in server.js, before anything else
  config/db.js            MongoDB connection
  config/razorpay.js      Lazily builds the Razorpay client (only fails when a payment is attempted)
  models/                 Mongoose schemas: User, Tree, Adoption, Sapling, SaplingOrder
  controllers/            Route handler logic, one file per resource
  routes/                 Express routers, one file per resource
  middleware/auth.js      JWT auth (protect) and admin guard (adminOnly)
  middleware/errorHandler.js  404 + centralised error responses
  utils/generateToken.js  Signs JWT tokens
  seed/                   Populates the database with sample trees / saplings
  server.js               App entry point
```

## API overview

| Method | Endpoint                    | Auth        | Description                          |
|--------|------------------------------|-------------|---------------------------------------|
| POST   | /api/auth/register            | Public      | Create an account                     |
| POST   | /api/auth/login                | Public      | Log in, returns a JWT                 |
| GET    | /api/auth/me                   | Logged in   | Current user's profile                |
| GET    | /api/trees                     | Public      | List trees (search/species/status filters) |
| GET    | /api/trees/species              | Public      | Distinct species, for filter dropdowns |
| GET    | /api/trees/stats/impact          | Public      | Aggregate impact numbers for the homepage |
| GET    | /api/trees/:id                  | Public      | Single tree's details                 |
| POST/PUT/DELETE | /api/trees             | Admin       | Manage the tree catalog               |
| GET    | /api/saplings                   | Public      | Sapling catalog (in stock only)       |
| GET    | /api/saplings/mine               | Logged in   | The current user's sapling orders     |
| POST/PUT/DELETE | /api/saplings          | Admin       | Manage the sapling catalog            |
| POST   | /api/payments/create-order        | Logged in   | Step 1 of tree adoption checkout      |
| POST   | /api/payments/verify-and-adopt     | Logged in   | Step 2 - verifies payment, creates the adoption |
| POST   | /api/payments/create-sapling-order  | Logged in   | Step 1 of standalone sapling checkout |
| POST   | /api/payments/verify-sapling-order   | Logged in   | Step 2 - verifies payment, creates the sapling order |
| GET    | /api/adoptions/mine               | Logged in   | The current user's adoptions          |
| PUT    | /api/adoptions/:id/cancel           | Logged in   | Cancel an adoption                    |

Send the JWT from login/register as `Authorization: Bearer <token>` on any protected route.

## Two independent checkout flows

**Tree adoption** (`create-order` -> Razorpay popup -> `verify-and-adopt`) is
started from a tree's Adopt page. It only ever touches the `Tree` and
`Adoption` collections.

**Sapling shop** (`create-sapling-order` -> Razorpay popup -> `verify-sapling-order`)
lives on the Trees page as a "Just want a sapling of your own?" section, and
works completely on its own - no tree adoption required. It only touches the
`Sapling` and `SaplingOrder` collections.

## Payments (Razorpay test mode)

Both checkout flows use Razorpay in **test mode** - no real money is ever charged.

1. Sign up free at https://dashboard.razorpay.com
2. Toggle to **Test Mode** (top bar switch)
3. Go to **Settings -> API Keys -> Generate Test Key**
4. Copy the Key Id and Key Secret into `backend/.env`:
   ```
   RAZORPAY_KEY_ID=rzp_test_xxxxxxxx
   RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxx
   ```
5. Restart the backend server.

### Test card / UPI details for the checkout popup

| Method | Details |
|--------|---------|
| Card   | Number `4111 1111 1111 1111`, any future expiry date, any 3-digit CVV |
| UPI    | Enter `success@razorpay` to simulate a successful payment |
