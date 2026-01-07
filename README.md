# circular-carousel

A small React + Vite demo that displays a circular image carousel. The carousel arranges images around a circle and lets you rotate through them with arrow buttons. Built with React, Vite, and Tailwind CSS.

## Features
- Lightweight React app bootstrapped with Vite.
- Circular image layout with simple rotation animation.
- Tailwind CSS utilities for styling.

## Quickstart

1. Install dependencies:

```bash
npm install
```

2. Run the dev server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Preview the production build locally:

```bash
npm run preview
```

## Notes
- This project uses Tailwind CSS via `src/index.css` . Ensure `tailwindcss` is installed (see `package.json`).
- If you see a blank page, open the browser console for errors and verify the `root` element exists in `index.html`.
- The carousel rotation and styling had small fixes (transform template, Tailwind class names) — check `src/App.jsx` and `src/index.css` for implementation details.

## Files of interest
- `src/App.jsx` — carousel component and layout.
- `src/main.jsx` — app entry and React mount.
- `src/index.css` — Tailwind directives and base styles.

If you want, I can run the dev server and verify the UI now.
