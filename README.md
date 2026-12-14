# VEDAVANTA — Nature’s Wisdom. Modern Living.

A luxury Ayurvedic wellness and modern living e-commerce storefront built with **React**, **TypeScript**, **Tailwind CSS**, and **Vite**, backed by the complete 218-product catalogue across 14 collections.

## Features
- **Full 218-Product Catalogue & 14 Collections:** Dedicated SEO-friendly category routes (`/category/:slug`), `/shop`, and individual product detail pages (`/product/:id`).
- **Bilingual Search & Filtering:** Instant search supporting Devanagari and Romanized/English botanical keywords, MRP range filters, pack format filters, and sorting.
- **Shopping Cart & Buy Now:** Slide-over Cart Drawer, `/cart` page, `localStorage` persistence, and direct Buy Now express checkout (`/checkout?mode=buy-now`).
- **Checkout & Order Confirmation:** Validated Indian delivery form, Cash on Delivery (COD), configurable Payment Gateway (`Test Mode` by default), and printable Order Confirmation receipts (`/order-confirmation/:orderId`).
- **Wishlist, Recently Viewed & WhatsApp Concierge:** Persistent wishlist drawer/page, browsing history, and pre-filled WhatsApp enquiries (displaying customer-facing MRP only).
- **Admin Dashboard (`/admin`):** Manage customer orders & statuses, toggle product visibility/merchandising, and view internal `MRP / DP / SP` catalogue data privately.

## Environment Variables
Create a `.env` file (or configure in **Vercel → Project Settings → Environment Variables**) based on `.env.example`:

- `VITE_PAYMENT_KEY_ID` *(optional)* — Merchant public key ID for online payment gateway integration. Leave unset to keep online payments in Test Mode.
- Also update `BRAND.whatsappNumber` in `src/config/brand.ts` with your live WhatsApp Business number before going live.

## Local Development
```bash
npm install
npm run dev
```

## Production Build & Vercel Deployment
```bash
npm run build
```
- Framework Preset: **Vite**
- Build Command: `npm run build` (`tsc -b && vite build`)
- Output Directory: `dist`
- SPA Routing: configured via `vercel.json`
