# Black Craft — Website Mockup

A design mockup for **Black Craft**, a Malé-based **foam board cutout** workshop and **print shop**.
Built by **Dheemi** as a clickable, front-end-only preview. No real backend, payments, or orders.

🔗 **Live preview:** https://muaaadh.github.io/blackcraft-mockup/

---

## What's inside

| Page | File | Purpose |
|------|------|---------|
| Landing | `index.html` | Hero, services, how-it-works, featured products, gallery, testimonials |
| Shop | `shop.html` | Filterable storefront — customise size/finish, add to cart |
| Checkout | `checkout.html` | Cart review, customer details, **design upload**, mock order placement |
| Marketing | `marketing.html` | Single-page marketing site — story, packages, portfolio, contact form |
| Admin portal | `admin.html` | Non-functional mock backend — dashboard, orders, products, customers, settings |

A slim banner across the top of every page marks it as a Dheemi mockup and links to the **Admin portal**.

## How it behaves

- **Storefront → admin link is live.** Placing a mock order at checkout saves it to `localStorage`; it then appears in the admin portal's *Orders* table. (Demo data only — nothing leaves the browser.)
- **Cart** persists in `localStorage` across pages.
- **Design upload** at checkout previews selected files locally; nothing is uploaded.
- **Admin actions** (edit/delete/add product, save settings) are intentionally non-functional and show a "demo only" notice.

## Tech

Plain **HTML + CSS + vanilla JS** — no build step, no framework. Hosted on **GitHub Pages**.

- Type: **Space Grotesk** (display) + **Inter** (body)
- Theme: dark, with an acid-lime accent
- Fully responsive (verified at 1440 / 768 / 390 px — no horizontal overflow)
- Real photography from Unsplash / Pexels

```
.
├── index.html  shop.html  checkout.html  marketing.html  admin.html
├── assets/
│   ├── css/   style.css · admin.css
│   ├── js/    data.js · main.js · admin.js
│   └── img/   product, gallery, hero & avatar photos
└── .nojekyll
```

## Run locally

It's a static site — open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

---

*Mockup crafted by Dheemi. Sample content and pricing are illustrative.*
