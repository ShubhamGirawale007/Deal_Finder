# DealFinder

DealFinder is a modern full-stack price comparison app for discovering product deals, comparing seller prices, saving wishlists, tracking price history, and setting price-drop alerts.

## Tech Stack

- Frontend: React, React Router, Tailwind CSS, Axios, Recharts
- Backend: Node.js, Express.js
- Database: MongoDB Atlas with Mongoose
- Authentication: JWT with bcrypt password hashing
- Deployment: Vercel for `client`, Render for `server`, MongoDB Atlas for data

## Features

- Product search with suggestions and demo fallback data
- Price comparison cards with image, store, price, discount, rating, and best-deal badges
- Filters for price, brand, rating, category, and store
- Sorting by lowest price, highest discount, top rated, and highest price
- Product details page with seller comparison, specs, coupons, related products, and price history chart
- JWT register, login, logout, and protected routes
- Wishlist add/remove flow
- Price-drop target alerts
- Deal of the day section
- Responsive dark/light UI
- User dashboard with saved products, alerts, wishlist summary, and recent searches

## Project Structure

```text
project/
├── client/
│   ├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── hooks/
│   └── utils/
├── server/
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   ├── middleware/
│   ├── config/
│   └── utils/
└── README.md
```

## Local Setup

1. Install dependencies:

```bash
npm run install:all
```

2. Configure environment files:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

3. Add your MongoDB Atlas connection string and JWT secret to `server/.env`.

4. Start the backend:

```bash
npm run dev:server
```

5. Start the frontend in another terminal:

```bash
npm run dev:client
```

Frontend runs on `http://localhost:5173`. Backend runs on `http://localhost:5000`.

## Demo Data

The server seeds sample products and price history when `SEED_SAMPLE_DATA=true` and the products collection is empty. You can force a reset with:

```bash
npm run seed --prefix server
```

The frontend also includes local fallback products, so the UI remains browsable before the backend or MongoDB Atlas is configured.

## API Overview

Authentication:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

Products and search:

- `GET /api/products`
- `GET /api/products/suggestions?q=phone`
- `GET /api/products/deals/today`
- `GET /api/products/meta/filters`
- `GET /api/products/:id`
- `GET /api/search?q=laptop`

Wishlist:

- `GET /api/wishlist`
- `POST /api/wishlist/:productId`
- `DELETE /api/wishlist/:productId`

Alerts:

- `GET /api/alerts`
- `POST /api/alerts`
- `PATCH /api/alerts/:alertId`
- `DELETE /api/alerts/:alertId`

## Deployment

### Backend on Render

Use the included `render.yaml` or create a Web Service manually:

- Root directory: `server`
- Build command: `npm install`
- Start command: `npm start`
- Environment variables:
  - `MONGODB_URI`
  - `JWT_SECRET`
  - `CLIENT_URL`
  - `SEED_SAMPLE_DATA=true`

### Frontend on Vercel

- Root directory: `client`
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable:
  - `VITE_API_URL=https://your-render-api.onrender.com/api`

## Real Commerce Integrations

This MVP uses seed/demo product data. A production version should add provider-specific integrations behind the backend, for example:

- Affiliate APIs or approved product feeds
- Scheduled price refresh jobs
- Cashback/coupon partners
- Email, Telegram, WhatsApp, or push notification providers
- Abuse prevention and rate limiting per user/search

The provider API folder structure is already added under `server/services/providers`. See `server/docs/provider-api-structure.md` for the exact flow and environment variables.

## Notes

Do not scrape e-commerce platforms unless their terms allow it. Prefer official APIs, affiliate feeds, or licensed datasets for a deployable production product.
