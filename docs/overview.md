# Phone Client — Overview

## What it is

A small React + Vite front-end for browsing a list of phones and opening a single phone details page.

## Pages

- `src/pages/Root.jsx` — root layout for the app
- `src/pages/Phones.jsx` — phone list page
- `src/pages/Phone.jsx` — single phone details page

## Routing

Routes are defined in `src/routes/Routes.jsx` using React Router 6. The app entry point is `src/main.jsx`.

## Dependencies

See `package.json`: React 18, React Router 6, localforage, match-sorter, and sort-by, with Vite 5 and ESLint 9 for development.
