# 🌳 Green Earth — Tree Plantation Store

> **🟢 Live Site:** [https://tree-selling-store-06.netlify.app/](https://tree-selling-store-06.netlify.app/)

A tree shopping and donation web app built around an environmental campaign. Browse real tree data fetched from a live API, filter by category, add trees to a cart, view detailed info in a modal, and donate through a built-in form. Built with Tailwind CSS, DaisyUI, and vanilla JavaScript — no frameworks, no build tools.

---

## 📁 Project Structure

```
Tree-selling-store/
│
├── index.html              # Full page structure — nav, banner, cards, cart, modal, footer
├── script.js               # All logic — API fetch, cart, modal, categories, spinner
├── style.css               # Custom styles + full mobile responsive overrides
├── tailwind.config.js      # Tailwind config with DaisyUI plugin
├── test.html               # Component playground (card, modal, cart item prototypes)
│
└── assets/
    ├── hero-leaf1.png      # Left decorative leaf in the banner
    ├── hero-leaf2.png      # Right decorative leaf in the banner
    └── about.png           # Campaign section image
```

---

## 🧩 Page Sections

### Navbar
A green (`#15803D`) navbar with the brand name on the left, three navigation links in the center, and a yellow "Plant a Tree" CTA button on the right. Fully responsive — collapses to a stacked column on mobile.

### Banner
A mint-green (`#CFF0DC`) hero section flanked by two decorative leaf images. Center content has the headline, a subtext about the 1 million tree mission, and a "Get Involved" button. On mobile the leaves stack above and below the text.

### Choose Your Trees
The core of the app — three columns sitting side by side:

**Categories sidebar** — dynamically populated from the API. Clicking a category fetches only that category's plants and highlights the active button in green. An "All Trees" button is always at the top and selected by default on load.

**Cards grid** — plant cards generated from API data. Each card shows the plant image, name, a short description, category badge, price in BDT (৳), and an "Add to Cart" button. Clicking the plant name opens the detail modal.

**Cart sidebar** — a fixed panel on the right that updates live. Each cart item shows the name, price, and quantity. Items can be removed with the ✕ icon. A running total is shown at the bottom.

### About the Campaign
A two-column section with a photo on the left and campaign text on the right — covers Green Earth's mission, 500K+ trees planted, and three bullet points on impact areas (habitat restoration, air quality, community support).

### Our Impact
Three DaisyUI cards showing the key stats: **500K+ Trees Planted**, **120+ Communities Involved**, **30+ Countries Reached**. Cards have a subtle hover color change.

### Plant a Tree Today
A dark green donation section with a form card. Users can enter their name, email, and select a tree count (1/10/15 trees) from a dropdown. Each option shows the price in BDT. A yellow "Donate Now" button sits at the bottom.

### Footer
A single-line copyright footer in deep forest green.

---

## ⚙️ JavaScript — How It Works

All logic lives in `script.js`. Here's what each piece does:

**API Integration**

Two endpoints from `openapi.programming-hero.com` are used:
- `/api/categories` — fetches all tree categories for the sidebar
- `/api/plants` — fetches all plants (used for the "All Trees" view)
- `/api/category/:id` — fetches plants filtered by category

On page load, `loadTreeContainer()` fetches categories, builds the sidebar buttons, then immediately calls `loadTreeCards(0)` to load all plants and auto-highlight the "All Trees" button.

**Loading Spinner**

`manageSpinner(true/false)` toggles a DaisyUI loading dots spinner while the API call is in flight. The cards container is hidden during loading and revealed once data arrives.

**Category Switching**

Each category button has an `onclick="loadTreeCards(id)"`. When clicked, all buttons lose their active green styling, and only the clicked one gets it back. The cards grid re-renders with the filtered results.

**Plant Modal**

`openPlantModal(plantId)` looks up the plant from `cachedPlants` (the last API response stored in memory) and fills in the modal fields — name, image, category, price, description — before calling `showModal()` on the `<dialog>` element.

**Cart System**

- `addToCart(plantId)` — checks if the item is already in the cart; if yes, increments quantity; if no, pushes a new entry. Updates the total and re-renders the cart UI.
- `removeFromCart(plantId)` — splices the item out of the cart array, subtracts the full item subtotal from total, and re-renders.
- `updateCartUI()` — wipes and rebuilds the cart HTML on every change. Creates the `#cart-items` container on first call if it doesn't exist yet.

---

## 🎨 Design

### Colors

| Name | Hex | Where used |
|---|---|---|
| Primary Green | `#15803D` | Navbar, active category, Add to Cart buttons, modal close |
| Dark Green | `#166534` | "Plant a Tree Today" section background |
| Deepest Green | `#14532D` | Footer background |
| Mint Banner | `#CFF0DC` | Hero banner and Impact section background |
| Page Background | `#DCFCE769` | Main content area (semi-transparent green tint) |
| Yellow CTA | `#FACC15` | All primary action buttons |
| Card Badge | `#DCFCE7` | Category badge background on plant cards |
| Cart Item Bg | `#F0FDF4` | Individual cart entry background |

### Typography

No custom font loaded — uses Tailwind's default system font stack. Font weights range from `400` to `700` throughout.

---

## 🛠️ Tech Stack

| Tool | Version / Source | Role |
|---|---|---|
| **HTML5** | Native | Full page structure |
| **Tailwind CSS** | v4 via CDN (`@tailwindcss/browser`) | Layout, spacing, colors, all utility classes |
| **DaisyUI** | v5 via CDN | Card, button, modal, spinner, select components |
| **Vanilla JavaScript** | Native | API calls, DOM generation, cart logic, modal, category filtering |
| **Font Awesome** | v7.0.1 via cdnjs | ✕ remove icon in cart items |
| **External API** | `openapi.programming-hero.com` | Live plant data — categories and product listings |
| **Netlify** | Hosting | Static site deployment |

---

## 📱 Mobile Responsiveness

All overrides are in `style.css` with `@media (max-width: 768px)` and `@media (max-width: 640px)` blocks.

| Section | Desktop | Mobile |
|---|---|---|
| Navbar | Row layout | Stacked column, centered |
| Banner | Three-column flex | Stacked, centered text |
| Main layout | Three-column (categories + cards + cart) | Single column, stacked |
| Cards grid | 3 columns | 1 column (≤640px), 2 columns (641–768px) |
| Cart section | Fixed `350px` sidebar | Full width, auto height |
| Impact cards | Horizontal flex row | Stacked column |
| About section | Image + text side by side | Stacked, image centered |
| Donation form | Centered card | Compressed, full-width inputs |

---


## 💡 Possible Next Steps

- Add quantity controls (+/−) inside the cart instead of just remove
- Persist cart in `localStorage` so it survives a page refresh
- Add a checkout flow or payment integration
- Search bar to filter plants by name within a category
- Lazy-load images for faster initial paint
- Replace `alert()` with toast notifications for a cleaner feel

---

*Built by argh-finds404 · Deployed on Netlify*
