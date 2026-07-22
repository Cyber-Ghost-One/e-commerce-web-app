<img width="1919" height="1079" alt="e-commerce-web-app" src="https://github.com/user-attachments/assets/de01e8c9-ce70-44cf-b010-12df1dddc397" />

# ⚡ Nimbus — Modern E-Commerce Platform

A feature-rich, high-performance e-commerce web application built with **Next.js (App Router)**, **Tailwind CSS**, **Drizzle ORM**, and **PostgreSQL**. Designed with dark mode, fluid animations, glassmorphism UI, real-time cart state management, and cloud database integration.

---

## ✨ Features

- 🎨 **Cinematic Landing Page (`/`)**: Brand presentation page featuring an animated gradient hero, floating product badges, interactive category showcase, trust marquee, core feature pillars, and customer testimonials.
- 🏪 **Store Showcase Page (`/home`)**: Dedicated storefront with real-time product search, category filtering, featured items, and new arrival drops.
- 📦 **Full Product Catalog (`/shop`)**: Filterable product catalog with real-time search, sorting, and category pills.
- 🔎 **Product Detail View (`/product/[slug]`)**: Dynamic product pages with gallery views, color/size variants, stock indicators, and quick cart actions.
- 🛒 **Slide-over Shopping Cart**: Persistent side drawer powered by Zustand, supporting quantity adjustments, item removal, and instant price recalculation.
- 💳 **Seamless Checkout (`/checkout`)**: Full checkout flow with form validation, discount codes (`WELCOME15`), tax & shipping calculation, and mock payment handling.
- 🌓 **Dark & Light Mode**: Seamless theme switching with persistent user preference.
- 🗄️ **Database Integration**: PostgreSQL (Neon Cloud / Local) managed with Drizzle ORM, schema push scripts, and mock data seeding.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack, React 19)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with custom keyframe animations & glassmorphism
- **Database**: [PostgreSQL](https://www.postgresql.org/) (Compatible with [Neon](https://neon.tech/))
- **ORM**: [Drizzle ORM](https://orm.drizzle.team/) & `drizzle-kit`
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/) (Client-side cart state)
- **Language**: TypeScript

---

## 🚀 Quick Start

### 1. Prerequisites

- **Node.js**: v18.x or higher
- **npm** or **pnpm**
- A **PostgreSQL** database (Local or Cloud instance such as [Neon](https://neon.tech/))

### 2. Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/your-username/e-commerce-web-app.git
cd "E-Commerce Web App"
npm install
```

### 3. Environment Setup

Create a `.env.local` file in the root directory:

```env
DATABASE_URL=postgresql://<user>:<password>@<host>/<dbname>?sslmode=require
```

### 4. Database Setup & Seeding

Push the schema to your PostgreSQL database and seed initial product data:

```bash
# Push schema to database
npx drizzle-kit push --config=drizzle.config.ts

# Seed initial catalog data
npx tsx src/db/seed.ts
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📂 Project Structure

```text
E-Commerce Web App/
├── public/                # Static assets & product images
│   └── images/
│       ├── hero/          # Hero banner images
│       └── products/      # Catalog product photos
├── src/
│   ├── app/               # Next.js App Router routes
│   │   ├── page.tsx       # Presentation / Landing page (/)
│   │   ├── home/          # Store showcase (/home)
│   │   ├── shop/          # Product catalog (/shop)
│   │   ├── product/       # Product detail (/product/[slug])
│   │   ├── checkout/      # Order checkout (/checkout)
│   │   └── api/           # API routes (products, orders)
│   ├── components/        # Reusable UI components
│   │   ├── layout/        # Header, Footer, Navigation
│   │   ├── CartDrawer.tsx # Slide-out shopping cart
│   │   └── ProductCard.tsx# Interactive product card
│   ├── db/                # Database configuration & schema
│   │   ├── index.ts       # Pool connection
│   │   ├── schema.ts      # Drizzle table definitions
│   │   └── seed.ts        # Database seeder script
│   ├── store/             # Global state (Zustand)
│   └── types/             # TypeScript interfaces
├── drizzle.config.ts      # Drizzle Kit configuration
├── next.config.ts         # Next.js configuration
└── package.json
```

---

## 📜 Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Next.js development server with Turbopack |
| `npm run build` | Builds the production bundle |
| `npm run start` | Runs the production build |
| `npx drizzle-kit push` | Syncs schema changes to the database |
| `npx tsx src/db/seed.ts` | Seeds the database with products |

---

## 🔒 License

All rights reserved. Proprietary project.
