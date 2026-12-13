# Phone Client

A React front-end for browsing phones and viewing phone details, built with React, Vite, and React Router.

## Features

- Browse all phones on the list page
- Search phones by name
- Sort phones by price (low to high / high to low)
- Empty state when no phones match the search
- Add phones to favorites from the list or details page; favorites are saved in `localStorage` and survive reload
- Favorites-only filter and favorites count on the list page
- Phone details page with a back link to the full list

## Tech Stack

- React 18, Vite 5
- React Router 6
- localforage, match-sorter, sort-by

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

Lint:

```bash
npm run lint
```

## Structure

- `src/main.jsx` — app entry point
- `src/routes/Routes.jsx` — route definitions
- `src/pages/Root.jsx` — root layout
- `src/pages/Phones.jsx` — phone list page
- `src/pages/Phone.jsx` — single phone details page

## Author

Kazi Muntasir Rahman — https://github.com/kaziMuntasirRahman
