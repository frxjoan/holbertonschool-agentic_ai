# Agentic AI landing page

Responsive landing page built with React, Vite, JavaScript, and Tailwind CSS.
The interface uses Lucide React for UI icons and Bootstrap Icons for social
icons; the Bootstrap CSS framework is not included.

## Run locally

```bash
npm install
npm run dev
```

Vite starts the development server at `http://localhost:3000`.

## Validate and build

```bash
npm run lint
npm run build
```

The production build is written to `dist/`.

## Deploy to GitHub Pages

```bash
npm run deploy
```

This builds the project and publishes `dist/` to the `gh-pages` branch. In the
repository's **Settings > Pages**, select the `gh-pages` branch and the root
folder. Vite uses a relative asset base so the build works from the repository's
GitHub Pages subpath.
