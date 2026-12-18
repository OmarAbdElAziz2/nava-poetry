# NAVA — دار نوا للنشر

An Arabic-language publisher and bookshop for Persian poetry and literature. A full
RTL front end in Modern Standard Arabic plus a real Node.js + Express + Mongoose
backend in `server/`.

All site copy — navigation, headings, buttons, forms, validation, cart, checkout,
admin and the seeded catalogue — is Arabic. The books are Persian literature, and
the verse shown on the site is presented in Arabic translation, labelled «ترجمة» on
each card.

**Live demo:** https://omarabdelaziz2.github.io/nava-poetry/

> The live demo is a static GitHub Pages deploy. **No server runs behind it.** Every
> book, poet, poem, category, price, rating and slide is seeded in
> `assets/js/data/seed.js` and read through a small data layer (`assets/js/api.js`)
> that behaves like the REST API: same shapes, same routes. Orders, the cart,
> likes and the login session are persisted in `localStorage`, so a visitor can add
> books, check out and then see the order in the admin view. The Express API in
> `server/` is the real backend for this app and is not required by the demo.

## Demo logins

| Role | Email | Password |
| --- | --- | --- |
| Customer | `demo@nava-pub.ir` | `Demo@1403` |
| Admin | `admin@nava-pub.ir` | `Nava@1403` |

The admin dashboard lives at `/admin.html`:

- **الطلبات** — every order placed through the checkout, with customer details,
  items, totals, payment method and a status control.
- **الكتب / الشعراء / أقسام الشعر / الأبيات** — full create, edit and delete over the
  content the site is built from, with field validation and a confirmation before
  anything is deleted. A new book goes to the front of the newest-books row and the
  public pages show it on their next load.
- **إعدادات الموقع** — name, tagline, hero copy, address, phone, email, opening hours,
  shipping cost and the free-shipping threshold. Saving re-renders the site chrome
  immediately, and there is a "restore the original data" action.

On the static demo those changes persist in the browser's `localStorage` under
`nava.content.v1`; with `API_BASE` set the same actions go to the API.

## Pages

| Page | What it is |
| --- | --- |
| `index.html` | Home: purple social bar + wordmark, header with search and cart, nav, hero, dark book carousel, poet filter chips, newest-books carousel on the purple band, poem-category cards, latest-poems grid |
| `book.html?slug=` | Book detail: cover, blurb, spec table, quantity, add to cart, related titles |
| `poems.html` | Poem archive with category filter |
| `cart.html` | Cart, checkout form and order confirmation with a tracking code |
| `login.html` | Customer sign-in, order history |
| `admin.html` | Admin sign-in and the orders dashboard |
| `credits.html` | Image sources |

## What is seeded

- **9 poets** — حافظ، سعدي، الرومي، الخيام، العطار، نظامي، رودكي، الجامي، شمس (with portraits)
- **12 books** — ديوان حافظ، كلستان سعدي، المثنوي المعنوي، رباعيات الخيام، منطق الطير،
  خمسة نظامي، بهارستان الجامي، غزليات سعدي، تذكرة الأولياء، ديوان رودكي، ليلى والمجنون،
  مختارات من الغزل المعاصر — each with price in Toman, rating, review count, pages, binding,
  stock, blurb and a cover photograph
- **5 poem categories** and **38 poems** (الغزل، الرباعي، المثنوي، الدوبيت، القصيدة), in Arabic translation
- **3 hero slides** and the site settings (contact, shipping, nav, socials)
- **3 historical orders** so the admin dashboard is not empty on first open

## Front end

Plain HTML/CSS/JS, no build step, every asset path relative so the site works from a
project subpath on GitHub Pages.

```
index.html  book.html  poems.html  cart.html  login.html  admin.html  credits.html
assets/
  css/style.css
  js/config.js        <- window.NAVA_CONFIG: API_BASE + slug (the only switch)
  js/data/seed.js     <- seeded content, the single source of truth
  js/api.js           <- data layer: live API with seeded fallback
  js/ui.js            <- header, footer, cover renderer, helpers
  js/home.js  book.js  poems.js  cart.js  login.js  admin.js
  img/                <- photography (Wikimedia Commons, public domain / CC)
```

### Switching to the live API

Set one constant in `assets/js/config.js`:

```js
window.NAVA_CONFIG = { API_BASE: 'https://api.example.com', SLUG: 'nava', BRAND: 'NAVA' };
```

With `API_BASE` set, the data layer calls `${API_BASE}/api/nava/...`; if a call fails
(or `API_BASE` is empty) it answers from the seeded module, so the demo never breaks.

## Backend (`server/`)

Node.js + Express + Mongoose, mounted at `/api/nava`.

```bash
cd server
npm install
MONGODB_URI="mongodb://127.0.0.1:27017" DB_NAME=nava npm run seed   # seed the database
MONGODB_URI="mongodb://127.0.0.1:27017" DB_NAME=nava npm start      # http://localhost:4000/api/nava
```

Environment: `MONGODB_URI`, `DB_NAME`, `PORT`, `JWT_SECRET`.

`server/app.js` exports the Express app and does not call `listen()`; `server/index.js`
is the local entry point that connects and listens. `server/routes/nava.js` is a
self-contained router with no import-time side effects, so a host can mount it at
`/api/nava`.

### Models

`Book`, `Poet`, `Poem`, `PoemCategory`, `Order`, `User`, `Slide`, `Setting`.

### Routes

| Method | Path | Notes |
| --- | --- | --- |
| GET | `/api/nava/settings` | site settings |
| GET | `/api/nava/slides` | hero carousel |
| GET | `/api/nava/poets` | poets with portraits |
| GET | `/api/nava/books` | `?poet=&q=&sort=&limit=` |
| GET | `/api/nava/books/:slug` | one book, enriched |
| GET | `/api/nava/poem-categories` | categories with their first poems |
| GET | `/api/nava/poems` | `?cat=&poet=&limit=` |
| POST | `/api/nava/orders` | creates an order, re-prices from the catalogue |
| GET | `/api/nava/orders` | admin only (Bearer JWT) |
| PATCH | `/api/nava/orders/:code/status` | admin only |
| POST | `/api/nava/auth/login` | returns `{ token, user }` |

`server/seed.js` loads the same `assets/js/data/seed.js` module the browser uses, so
there is one copy of the content.

## Credit

Every page carries `تصميم وتطوير عمر عبدالعزيز` in the footer on its own line, linking to
https://github.com/OmarAbdElAziz2 .

## Images

All photography and miniature art comes from Wikimedia Commons (public domain or
CC-licensed): Persian manuscript bindings, illuminated pages, miniatures, portraits
of the poets by Hossein Behzad, and photographs of the Hafez and Khayyam tombs.
Attribution is on `credits.html`.
