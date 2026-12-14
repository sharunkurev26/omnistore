# OmniStore — React E-Commerce Mini Store

A React e-commerce web application built step-by-step with Vite across four weekly milestones—starting from a component grid and local product data, adding interactive cart state and search, integrating DummyJSON APIs and React Router, and finishing with global `CartContext`, `localStorage` persistence, validated checkout, and static deployment.

**Live Demo:** `<add-your-netlify-or-vercel-url-here>`

---

## Weekly Progression & Features

### Week 1 — Storefront Setup & Reusable Components
- Initialized the project with Vite (`npm create vite@latest omnistore -- --template react`) and structured reusable components under `src/components/`.
- Created `src/data/products.js` exporting 8–10 product objects (`id`, `title`, `price`, `category`, `image`) and formatted prices in INR (`en-IN`).
- Built `Header`, `ProductCard` (receiving product data via props), and `ProductGrid` (rendering cards via `.map()` with `key={product.id}`) styled with CSS Grid.

### Week 2 — Interactive Cart & Live Search
- Added cart state (`{ id, title, price, qty }`) and passed `onAddToCart` down so adding an existing item increments `qty` without mutating state.
- Built a `Cart` panel with `+` and `-` quantity controls (removing items when quantity reaches `0`), a remove action, and totals derived with `.reduce()`.
- Displayed live item counts in the header cart indicator and added a controlled search input that filters products by title and shows `"No products found"` when no items match.

### Week 3 — DummyJSON API & React Router
- Fetched products from `https://dummyjson.com/products?limit=30` inside `useEffect` (`[]`) with `"Loading products..."` and friendly error states instead of a blank screen.
- Configured React Router (`Routes`, `Route`, `Link`) with `/` for the product grid, `/product/:id` for product details, and a fallback `404` route for unknown paths.
- Built `ProductDetail` using `useParams` to load `https://dummyjson.com/products/<id>` and display product images, description, rating, and an **Add to cart** action.

### Week 4 — `CartContext`, `localStorage`, Checkout & Deployment
- Created `src/context/CartContext.jsx` (`CartProvider` + context actions) and synced cart state with `localStorage` on mount and on every cart change, removing cart prop drilling across components.
- Added `/checkout` featuring a controlled form (`name`, `phone`, `address`, `pincode`) beside a live order summary.
- Validated required fields, 10-digit phone numbers, and 6-digit pincodes on submit with per-field error messages; on valid submission, cleared the cart and showed an **Order placed** confirmation with a generated order number.
- Prepared production build (`npm run build`), SPA fallback configuration, screenshots, and deployment to Netlify or Vercel.

---

## Tech Stack

- **Frontend:** React, React Router DOM
- **Build Tool:** Vite
- **Styling:** CSS (`src/index.css`, `src/App.css`)
- **Data & Persistence:** DummyJSON API (Week 3+), React Context API, `localStorage`

---

## Project Structure

```text
omnistore/
├── public/
│   └── _redirects              # SPA fallback for Netlify (/* /index.html 200)
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductGrid.jsx
│   │   └── Cart.jsx
│   ├── context/
│   │   └── CartContext.jsx
│   ├── data/
│   │   └── products.js
│   ├── pages/
│   │   ├── ProductDetail.jsx
│   │   ├── Checkout.jsx
│   │   └── NotFound.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── README.md

## Live Demo

**Deployed App:** https://omnistore-n2jq8g1yh-sharun4.vercel.app