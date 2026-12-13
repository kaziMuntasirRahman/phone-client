# Changelog

## 2026-12-13

- Phone list (`src/pages/Phones.jsx`): added favorites saved in `localStorage` (`phone-client:favorite-ids`), a favorites count, a "Favorites only" filter, and an empty state when no favorites match.
- Phone details (`src/pages/Phone.jsx`): added the same favorite toggle, sharing the saved favorites with the list page.

## 2026-12-08

- Phone list (`src/pages/Phones.jsx`): added search by name, price sort (low to high / high to low), an empty state when nothing matches, and alt text on phone images.
- Phone details (`src/pages/Phone.jsx`): added a "Back to all phones" link, alt text on the phone image, and removed the debug `console.log` and the stray `to` prop on the details container.

## 2026-11-27

- Replaced the default Vite README with a real project README: tech stack, how to run, build, lint, and project structure.
- Added `docs/overview.md` describing the pages (`Root`, `Phones`, `Phone`) and routing in `src/routes/Routes.jsx`.
- No code changes in this update — documentation only.
