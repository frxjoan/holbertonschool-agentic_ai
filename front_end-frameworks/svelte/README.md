# Agentic AI — Svelte

This project is the Svelte 5 implementation of the Agentic AI landing page previously developed with React and Vue.

The objective is to preserve the original application's design, functionality and component-based architecture while exploring Svelte's programming model.

## Technologies

- Svelte 5 and JavaScript
- Vite
- Tailwind CSS
- Lucide Svelte
- Bootstrap Icons
- ESLint
- Node.js test runner
- GitHub Pages

## Installation

```bash
npm install
npm run dev
```

The development server is available at http://localhost:3000.

## Available scripts

```bash
npm run dev
npm run lint
npm run fix
npm run test
npm run build
npm run preview
npm run deploy
```

## Project structure

- `src/components/ui/`: reusable UI components.
- `src/components/cards/`: statistics, features and insight cards.
- `src/components/layout/`: header, navigation and footer.
- `src/components/sections/`: landing page sections.
- `src/services/`: framework-independent form validation logic.
- `tests/`: unit tests.
- `src/App.svelte`: root application component.
- `src/main.js`: application entry point.

## Svelte concepts

The application uses Svelte 5 runes for props, reactive state and derived values.

Conditional and dynamic rendering use Svelte template blocks. Form inputs are synchronized with reactive state through bindings, while callback props allow communication between components.

The contact form is a demonstration and does not send messages to an external service.

## Deployment

```bash
npm run deploy
```

The application is configured for deployment to the `front_end-frameworks/svelte` subdirectory on GitHub Pages.

## Framework comparison

See [comparison.md](./comparison.md) for a comparison of the React, Vue and Svelte implementations.
