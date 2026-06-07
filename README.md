# 💄 GlowCart — Beauty & Skincare Marketplace

> A modern, full-stack beauty e-commerce platform with floating serum animations, AI-powered skin recommendations, and a complete shopping experience.

---

## 🌸 Features

- **Floating Serum Hero** — CSS keyframe animation with mouse parallax & glow effects
- **Skin Type Quiz** — Instant product recommendations based on skin type
- **AI Beauty Assistant** — Personalised routine builder (age + skin type + concern)
- **Full Cart System** — Add, remove, update quantity, free shipping threshold
- **Wishlist** — Save & move to cart
- **Product Modal** — Tabs for description, ingredients, reviews
- **User Auth** — Register / Login with JWT, skin profile stored
- **Beauty Profile Dashboard** — Order history, recommendations, account details
- **Checkout Flow** — 3-step (address → payment → confirm)
- **Order Success** — Animated confirmation page
- **Responsive** — Works on mobile, tablet, desktop

---

## 🗂️ Project Structure

```
glowcart/
├── frontend/                  # React + Vite
│   ├── src/
│   │   ├── components/        # Navbar, Hero, ProductCard, CartPanel, etc.
│   │   ├── pages/             # Home, Shop, Quiz, Wishlist, Auth, Profile, Checkout
│   │   ├── context/           # CartContext (global state)
│   │   └── data.js            # Local product data (fallback)
│   └── vite.config.js
│
└── backend/                   # Node.js + Express
    ├── models/                # User, Product, Order (Mongoose)
    ├── routes/                # /api/auth, /api/products, /api/orders
    ├── middleware/            # JWT auth, admin guard
    ├── seed.js                # Database seeder
    └── server.js              # Main entry
```

---

## 🔑 Demo Accounts (after running seed)

| Role  | Email                  | Password  |
|-------|------------------------|-----------|
| Admin | admin@glowcart.com     | admin123  |
| User  | demo@glowcart.com      | demo123   |

---

## Setup

**Backend**
```bash
cd backend
npm install
# Add MONGO_URI to .env
npm run seed
npm run dev        # http://localhost:5000
```

**Frontend**
```bash
cd frontend
npm install
npm run dev        # http://localhost:3000
```

---

## 🛠️ Tech Stack

| Layer    | Tech                          |
|----------|-------------------------------|
| Frontend | React 18, Vite, React Router  |
| State    | Context API + localStorage    |
| Styling  | Pure CSS with CSS Variables   |
| Backend  | Node.js, Express              |
| Database | MongoDB Atlas + Mongoose      |
| Auth     | JWT (30-day tokens)           |

---

## 📦 Deployment

**Frontend** → Vercel / Netlify  
**Backend**  → Railway / Render / Heroku  
**Database** → MongoDB Atlas (free tier works)

Set `MONGO_URI` and `JWT_SECRET` in your deployment environment variables.

---

*Built with 💄 for every skin type.*
