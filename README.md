# ShopEase — MERN Stack E-Commerce App

A full-stack, responsive e-commerce web application built with **MongoDB, Express.js, React.js (Vite), and Node.js**, styled with **Tailwind CSS**.

## Features

- User registration & login with **JWT authentication**
- Role-based access control (**Admin** / **User**)
- Product catalog with image, name, price, description
- Search products and filter by category
- Add to cart / update quantity / remove from cart
- Checkout page with shipping form and order summary
- Order history for logged-in users
- Admin dashboard: manage orders (update status), add/edit/delete products
- Fully responsive UI (mobile, tablet, desktop)
- Toast notifications for success/error feedback

## Tech Stack

**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs
**Frontend:** React 18, Vite, Tailwind CSS, React Router v6, Axios, react-hot-toast

## Project Structure

```
ecommerce-mern/
├── backend/
│   ├── config/db.js
│   ├── controllers/        # auth, product, cart, order logic
│   ├── middleware/         # JWT auth guard, admin guard, error handler
│   ├── models/             # User, Product, Cart, Order (Mongoose schemas)
│   ├── routes/             # REST API routes
│   ├── seed/seedData.js    # sample products + admin seeder
│   ├── utils/generateToken.js
│   ├── server.js
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/axios.js        # pre-configured axios instance (adds JWT header)
    │   ├── components/         # Navbar, Footer, ProductCard, route guards, Loader
    │   ├── context/            # AuthContext, CartContext
    │   ├── pages/               # Home, Login, Register, Cart, Checkout, Orders...
    │   ├── pages/admin/         # Dashboard, ProductList, ProductForm
    │   ├── App.jsx
    │   └── main.jsx
    ├── tailwind.config.js
    └── package.json
```

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB running locally or a MongoDB Atlas connection string

### 1. Backend Setup

```bash
cd backend
cp .env.example .env
# edit .env and set MONGO_URI, JWT_SECRET, etc.
npm install
npm run seed     # optional: creates an admin user + 8 sample products
npm run dev       # starts the API on http://localhost:5000
```

The seeder creates an admin account:
- **Email:** admin@example.com
- **Password:** admin123

> Note: the first user ever registered through the app also automatically becomes an admin, so you can skip seeding and just register normally to get admin access.

### 2. Frontend Setup

```bash
cd frontend
cp .env.example .env
# VITE_API_URL should point at your backend, e.g. http://localhost:5000/api
npm install
npm run dev       # starts the app on http://localhost:5173
```

Open http://localhost:5173 in your browser.

## REST API Overview

| Method | Endpoint                     | Description                    | Auth        |
|--------|-------------------------------|---------------------------------|-------------|
| POST   | /api/auth/register            | Register a new user             | Public      |
| POST   | /api/auth/login                | Login and receive a JWT         | Public      |
| GET    | /api/auth/profile              | Get logged-in user profile      | User        |
| GET    | /api/products                  | List products (search/filter)   | Public      |
| GET    | /api/products/categories       | List distinct categories        | Public      |
| GET    | /api/products/:id              | Get single product              | Public      |
| POST   | /api/products                  | Create product                  | Admin       |
| PUT    | /api/products/:id               | Update product                  | Admin       |
| DELETE | /api/products/:id               | Delete product                  | Admin       |
| GET    | /api/cart                      | Get current user's cart         | User        |
| POST   | /api/cart                      | Add item to cart                | User        |
| PUT    | /api/cart/:productId            | Update item quantity            | User        |
| DELETE | /api/cart/:productId            | Remove item from cart           | User        |
| DELETE | /api/cart                      | Clear cart                      | User        |
| POST   | /api/orders                    | Place an order (checkout)       | User        |
| GET    | /api/orders/my-orders           | Get logged-in user's orders     | User        |
| GET    | /api/orders/:id                 | Get single order                | User/Admin  |
| GET    | /api/orders                    | Get all orders                  | Admin       |
| PUT    | /api/orders/:id/status          | Update order status             | Admin       |

## Deployment Notes

- **Backend:** deploy to Render/Railway/Fly.io/Heroku-style hosts; set `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` env vars. Use MongoDB Atlas for the database.
- **Frontend:** `npm run build` produces a static `dist/` folder deployable to Vercel/Netlify. Set `VITE_API_URL` to your deployed backend URL.
- Update `CLIENT_URL` in the backend `.env` and CORS config to match your deployed frontend domain.

## Notes for Beginners

- All backend code uses ES Modules (`import`/`export`) for consistency with the frontend.
- JWT is stored in `localStorage` alongside basic user info; axios automatically attaches it to every request via an interceptor.
- Cart data lives in MongoDB per-user, so it persists across sessions/devices once logged in.
- Placing an order snapshots cart items into the order, decrements stock, and empties the cart.
