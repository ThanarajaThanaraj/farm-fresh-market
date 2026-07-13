# Farm Fresh Market — Milestone 1

A farm-to-door grocery storefront: customer home page, category browsing,
product listings, search, and the backend API + database that power them.

Tech stack: **React (Vite) + Tailwind CSS** on the frontend, **FastAPI** on
the backend, **MySQL** for storage.

```
farm-fresh-market/
├── backend/
│   ├── app/
│   │   ├── main.py            FastAPI app, CORS, error handler
│   │   ├── database.py        SQLAlchemy engine/session
│   │   ├── models.py          categories, products ORM models
│   │   ├── schemas.py         Pydantic request/response models
│   │   └── routers/
│   │       ├── categories.py  GET categories, GET products by category
│   │       └── products.py    GET featured / popular / search / detail
│   ├── database/
│   │   ├── schema.sql         CREATE TABLE statements
│   │   └── seed.sql           Sample categories + products
│   ├── requirements.txt
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── api/                axios client + endpoint calls
    │   ├── components/         Header, NavBar, SearchBar, HeroBanner,
    │   │                       CategoryCard/Section, ProductCard/Section,
    │   │                       Footer, Loader, ErrorMessage
    │   ├── context/CartContext.jsx
    │   ├── pages/               Home, CategoryPage, SearchResultsPage,
    │   │                        ProductDetailPage, CartPage
    │   ├── App.jsx / main.jsx
    │   └── index.css
    ├── tailwind.config.js       green/nature design tokens
    └── vite.config.js           dev proxy: /api -> http://localhost:8000
```

## 1. Database setup

```bash
mysql -u root -p < backend/database/schema.sql
mysql -u root -p < backend/database/seed.sql
```

## 2. Backend setup

```bash
cd backend
python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # edit with your MySQL credentials
uvicorn app.main:app --reload --port 8000
```

API docs: http://localhost:8000/docs

Endpoints:
| Method | Path                              | Purpose                          |
|--------|------------------------------------|-----------------------------------|
| GET    | /api/categories                    | All active categories + counts   |
| GET    | /api/categories/{id}                | Single category                  |
| GET    | /api/categories/{id}/products       | Products in a category (paged)   |
| GET    | /api/products/featured              | Featured products                |
| GET    | /api/products/popular               | Popular products                 |
| GET    | /api/products/search?q=...          | Search by product or category name |
| GET    | /api/products/{id}                  | Single product detail            |

## 3. Frontend setup

```bash
cd frontend
npm install
npm run dev
```

App runs at http://localhost:5173 and proxies `/api` calls to the backend
at `http://localhost:8000` (see `vite.config.js`). For a production build,
set `VITE_API_BASE_URL` to your deployed API origin.

```bash
npm run build
```

## Notes on the schema

The brief's `products` table is implemented as specified, with one addition:
an `is_popular` boolean flag (alongside `is_featured`) so the "Popular
Products" API has its own explicit data source rather than reusing the
featured flag or guessing at a "popularity" metric that wasn't otherwise
defined. Both are simple booleans that can be toggled from an admin tool in
a later milestone.

## Design direction

Green and nature-led, built around a deep forest green, warm harvest gold,
and a soft cream background — evoking dairy, farm, and harvest without
leaning on stock agricultural clichés. Cards use a gently organic
(unevenly-rounded) corner radius rather than uniform rounded corners, and
the hero uses a soft ambient glow plus a hand-drawn-style wave divider as
the page's one signature flourish.
