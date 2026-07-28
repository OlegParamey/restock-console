# Restock Console

Internal procurement tool — a **Working List** (dense product table) and a **Product** detail page, backed by the [DummyJSON](https://dummyjson.com) products API.

## Stack

- **React 18** + **TypeScript**
- **Vite** (dev server / build)
- **Tailwind CSS 3** (utility styling, custom `console.*` color palette in `tailwind.config.js`)
- **React Router 6** — routing plus `useSearchParams` as the single source of truth for list state

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run preview  # serve the build
```

## Routes

| Path            | Screen                                              |
| --------------- | --------------------------------------------------- |
| `/products`     | Working List (table + toolbar + pagination)         |
| `/products/:id` | Product page (gallery, details, logistics, reviews) |

## URL-driven state (`useSearchParams`)

All list query state lives in the query string, so any view is shareable and
reload-safe — e.g. `/products?search=phone&category=laptops&sort=price-desc&page=2`.

| Param      | Meaning                                                                             |
| ---------- | ----------------------------------------------------------------------------------- | --- |
| `search`   | Name search, matched against `title` only (debounced 450 ms before it hits the URL) |
| `category` | Category filter (omitted when `all`)                                                |
| `sort`     | `price-asc` \| `price-desc` \| `stock-asc` \| `stock-desc`                          |
| `page`     | 1-based page (30 items per page)                                                    |     |

Changing a filter resets `page`; paging preserves the other params. Empty/default
values are stripped from the URL to keep it clean. Going back from the product
page preserves the list's filters and page (state lives in the URL, not
component state).

## Notes on the API

- Category browsing and sorting/pagination ride DummyJSON's `sortBy`/`order`/`limit`/`skip`
  params directly. A `select` list trims list payloads to the rendered columns.
- **Search is title-only.** DummyJSON's `/products/search?q=` matches across
  `title`, `description`, `brand`, etc., so the full match set is fetched
  (`limit=0`), filtered client-side down to `title` matches, and paginated
  client-side — this keeps `total`/pagination accurate for a title-only search
  instead of inheriting DummyJSON's broader match count.
- **Running out is the supplier's own flag**, not a derived threshold:
  `availabilityStatus === 'Low Stock'` (`isLowStock` in `types.ts`). The
  toolbar counter reflects low-stock rows on the current page.
- The product **average rating is computed** from the `reviews` array rather
  than read from the API's `rating` field. Products with no reviews show `0`.
- **Order counter** in the header persists to `localStorage` and survives a
  page reload; there's no separate order screen.

## Structure

```
src/
├── api.ts                      # DummyJSON fetch layer (typed)
├── types.ts                    # Product/Category/Review types, isLowStock, PatchFunction
├── main.tsx                    # app entry point
├── App.tsx                     # router setup
├── index.css                   # Tailwind directives + base styles
│
├── lib/
│   └── format.ts                # money, titleCase, review average, stars, dims, sanitizeSearch
│
├── hooks/
│   ├── useDebounce.ts            # debounced input value
│   ├── useOrder.ts                # persisted order counter (localStorage)
│   ├── useProduct.ts              # single product fetch (abort + race-guard)
│   ├── useProductData.ts          # product list + categories fetch (abort + race-guard)
│   └── useProductFilters.ts       # URL <-> search/category/sort/page state, debounce commit
│
├── components/
│   ├── Layout.tsx                 # header (order counter, pulse animation) + <Outlet/>
│   ├── LowStockBadge.tsx
│   ├── Spinner.tsx
│   └── ErrorState.tsx
│
└── pages/
    ├── WorkingList/
    │   ├── WorkingList.tsx        # orchestrator: filters, data, empty/loading/error states
    │   ├── ToolBar.tsx            # search input, category/sort selects, running-out counter
    │   ├── ProductTable.tsx       # the product table
    │   └── Pagination.tsx         # page window + prev/next
    │
    └── ProductPage/
        ├── ProductPage.tsx        # orchestrator: product fetch, gallery/review local state
        ├── Gallery.tsx            # main image + thumbnail strip
        ├── Details.tsx            # title, price, description, add-to-order, low-stock badge
        ├── Logistics.tsx          # weight/dimensions/shipping/returns/warranty
        └── Reviews.tsx            # sorted review list + newest/oldest toggle
```

## Styling

All colors are centralized as Tailwind theme tokens in `tailwind.config.js` (surfaces, borders, text, accent, warning, rating) — changing a token there updates every usage across the app, no
hardcoded hex values in component files.
