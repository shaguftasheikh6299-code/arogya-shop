# Utkarsh Arogya Centre — D2C Ayurvedic Store

## Original problem statement
Build a clean, mobile-first D2C Ayurvedic E-Commerce website for "Utkarsh Arogya Centre" (Nagpur, Maharashtra) inspired by hoophello.com. Selling Ayurvedic products only (no therapy booking). React + Tailwind with mock data and localStorage. Announcement bar, header (Shop All, Combos, Best Sellers, About, Admin, search, cart badge), hero with Shop Now/Explore Combos, category pills, product grid (rating, benefit tag, MRP strike, % OFF, Add to Cart), PDP modal (gallery, ingredients, How to Use accordion, benefits, qty, Add to Cart/Buy Now), cart drawer (₹499 free-shipping bar, qty, AROGYA10 coupon), checkout (name, phone, address, pincode, Razorpay placeholder + COD, saves order, WhatsApp summary to 8007309900), admin /admin PIN 1234 (products CRUD, order status, announcement text), footer with Privacy/Terms/Shipping/Refund policies. Colors #FAF8F5 / #1B4332 / #D97706 / #1F2937, Plus Jakarta Sans.

## Architecture
Frontend-only. React + Tailwind + framer-motion + lenis. State in `src/lib/store.js` (context + localStorage keys uac_products, uac_cart, uac_orders, uac_announcements, uac_coupon). Seed catalogue in `src/data/products.js`. Routes: `/`, `/admin`, `/policy/:slug`.

## Implemented (2026-12-20)
- Rotating announcement bar, sticky header with search + live cart badge, kinetic masked hero with 3D tilt/parallax, editorial marquee
- 8 sample products, category pills, best sellers filter, PDP modal, cart drawer with coupon + free-shipping progress
- Checkout with validation, COD / Pay Online (Razorpay PLACEHOLDER, no real payment), order confirmation + WhatsApp link
- Admin (PIN 1234, client-side only): product add/edit/delete, order status, announcement editor
- 4 policy pages, custom SVG logo + favicon

## Backlog
- P0: Real Razorpay integration (needs user keys); backend + DB so orders are shared across devices (currently per-browser)
- P1: Real product photos, server-side admin auth, stock decrement on order
- P2: Reviews, WhatsApp floating button, SEO
