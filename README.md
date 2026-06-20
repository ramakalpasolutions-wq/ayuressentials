# Aarshadhaatu — Premium Ayurvedic E-Commerce Platform

> Ancient Wisdom. Modern Wellness.

A full-stack, highly animated Ayurvedic wellness e-commerce platform built with Next.js 15, React 19, Framer Motion, Tailwind CSS, MongoDB, Cloudflare R2, and Razorpay.

## ✨ Features

- **Galaxy-themed UI** — aurora gradients, floating particles, glassmorphism, custom magnetic cursor
- **Full Shop Experience** — product listing with filters/search/sort, quick view, product detail pages with image zoom
- **Cart & Checkout** — persistent cart (localStorage), multi-step checkout, Razorpay-ready payment flow
- **User Dashboard** — profile, orders, wishlist, addresses, consultation history
- **Admin Panel** — products, orders, customers, blog CMS, analytics dashboard
- **SEO Ready** — dynamic sitemap, robots.txt, Open Graph metadata
- **Production-ready architecture** — MongoDB/Mongoose models, Cloudflare R2 storage service, Razorpay service layer, JWT auth scaffolding

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| UI Library | React 19 |
| Styling | Tailwind CSS |
| Animation | Framer Motion + Lenis (smooth scroll) |
| Database | MongoDB + Mongoose |
| File Storage | Cloudflare R2 (S3-compatible) |
| Payments | Razorpay |
| Auth | JWT + bcryptjs |
| State | React Context (Cart, Auth) |

## 📁 Project Structure

```
src/
├── app/                  # App Router pages & API routes
│   ├── shop/             # Shop listing page
│   ├── product/[slug]/   # Product detail page
│   ├── cart/             # Cart page
│   ├── checkout/         # Multi-step checkout
│   ├── dashboard/        # User account dashboard
│   ├── admin/            # Admin panel (products, orders, customers, blogs, analytics)
│   └── api/               # API routes (products, orders, auth, checkout, upload)
├── components/
│   ├── ui/                # Button, Badge, Reveal, Stagger, Counter
│   ├── layout/             # Navbar, Footer, AdminSidebar
│   ├── product/            # ProductCard, CartDrawer, QuickViewModal
│   └── common/             # CustomCursor, SmoothScroll, GalaxyBackground
├── sections/                # Homepage sections (Hero, Why Us, Featured, etc.)
├── context/                 # CartContext, AuthContext
├── data/                    # Sample product/testimonial/blog data
├── models/                  # Mongoose schemas (Product, Order, User, BlogPost)
├── services/                 # razorpay.js, r2Storage.js
├── lib/                      # mongodb.js connection helper
├── hooks/                    # useMediaQuery, useScrollPosition
├── utils/                    # cn.js (formatting, slugify, etc.)
└── constants/                 # Site-wide config
```

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.local.example` to `.env.local` and fill in your credentials:

```bash
cp .env.local.example .env.local
```

You'll need:
- **MongoDB**: a connection string from MongoDB Atlas (or local MongoDB)
- **Cloudflare R2**: account ID, access key, secret key, bucket name, and public URL
- **Razorpay**: key ID and secret from your Razorpay dashboard
- **JWT_SECRET**: any long random string for signing auth tokens

### 3. Run the development server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

### 4. Build for production

```bash
npm run build
npm run start
```

## 🔌 Wiring Up the Backend

The frontend currently runs on **mock data** (`src/data/products.js`) so the site is fully browsable out of the box. To go live:

1. **MongoDB**: Set `MONGODB_URI` in `.env.local`. The API routes in `src/app/api/products` and `src/app/api/orders` are ready to use the Mongoose models in `src/models/`.
2. **Razorpay**: Set `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET`. The checkout page calls `/api/checkout/create-order` to create an order and `/api/checkout/verify` to verify payment signatures (see `src/services/razorpay.js`).
3. **Cloudflare R2**: Set the `R2_*` variables. Use `/api/upload` (backed by `src/services/r2Storage.js`) to upload product images from the admin panel.
4. **Auth**: `/api/auth/register` and `/api/auth/login` are scaffolded with bcrypt password hashing and JWT cookies. Swap `AuthContext`'s placeholder `login()` to call these routes.

## 📦 Key Pages

| Route | Description |
|---|---|
| `/` | Homepage with hero, categories, featured products, testimonials |
| `/shop` | Full product catalog with filters, search, sort |
| `/product/[slug]` | Product detail with gallery, tabs, related products |
| `/cart` | Cart management with coupon codes |
| `/checkout` | 3-step checkout (address → payment → review) |
| `/dashboard` | User account area |
| `/admin` | Admin dashboard (products, orders, customers, blogs, analytics) |

## 🎨 Design System

Custom Tailwind theme with `gold`, `forest`, `earth`, `cream`, `bark`, `sage`, `saffron` color palettes. Galaxy/aurora backgrounds, glassmorphism utility classes (`.glass`, `.glass-gold`, `.glass-dark`), and a custom magnetic cursor are defined in `src/app/globals.css` and `tailwind.config.js`.

## 📄 License

Proprietary — Aarshadhaatu Ayurveda Pvt. Ltd.
