# React + Rsbuild Starter (JavaScript)

Modern React 19 starter powered by [Rsbuild](https://rsbuild.rs), Tailwind CSS 4, React Router 7, ESLint 9 flat config, Prettier 3, Husky, and lint-staged. Everything ships pre-wired for a smooth developer experience with automated formatting and linting on commit.

## Highlights

- ⚡️ **Fast dev experience:** Rsbuild + React Fast Refresh + JSX Transform.
- 🎨 **Styling pipeline:** Tailwind CSS 4 with PostCSS and dark-friendly defaults.
- ✅ **Code quality:** ESLint 9 flat config (React, Hooks, Refresh) and Prettier 3.
- 🔁 **Routing ready:** React Router 7 with example pages and navigation shell.
- 🔐 **Commit hygiene:** Husky pre-commit hook running lint-staged (ESLint + Prettier).

## Prerequisites

- Node.js 18+ (LTS recommended)
- npm 9+ (shipped with Node 18+)
- Git (required for Husky hooks)

## Quick start

```bash
# Install dependencies
npm install

# Set up Husky Git hooks (needs Git repo initialised)
npm run prepare

# Start the dev server at http://localhost:3000
npm run dev
```

## Available scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start Rsbuild dev server with hot reloading. |
| `npm run build` | Produce an optimized production bundle. |
| `npm run preview` | Serve the production build locally. |
| `npm run lint` / `npm run lint:fix` | Run ESLint (flat config) with/without auto-fix. |
| `npm run format` / `npm run prettier:check` | Format or validate formatting with Prettier. |
| `npm run prepare` | Install Husky hooks (runs automatically on `npm install` if missing). |

### Git hooks

Husky installs a `pre-commit` hook that runs `lint-staged`. Staged JavaScript files are linted with ESLint (`--fix --max-warnings=0`) and then formatted with Prettier; staged JSON/CSS/Markdown/HTML files are formatted with Prettier.

## Project layout

```
.
├── src/
│   ├── index.jsx          # App entry (StrictMode + BrowserRouter + Tailwind import)
│   ├── index.css          # Tailwind layer imports and global tokens
│   ├── App.jsx            # Layout, navigation, and route definitions
│   └── pages/             # Example route components
├── eslint.config.mjs      # ESLint 9 flat config (React + Hooks + Refresh + Prettier)
├── tailwind.config.mjs    # Tailwind 4 content paths and theme customisations
├── postcss.config.mjs     # PostCSS plugin chain (Tailwind + Autoprefixer)
├── rsbuild.config.mjs     # Rsbuild setup with the React plugin
└── .husky/pre-commit      # lint-staged hook
```

## Styling

- Tailwind CSS 4 (oxide engine) is enabled via `@tailwindcss/postcss`.
- Global Tailwind layers (`base`, `components`, `utilities`) are imported in `src/index.css`.
- Customize design tokens inside `tailwind.config.mjs`. Content globs cover `index.html` and all JS/JSX files in `src/`.

## Routing

`src/App.jsx` sets up `BrowserRouter`, top-level navigation, and four sample routes (`Home`, `About`, `GettingStarted`, `NotFound`). Replace or extend the contents of `src/pages/` to fit your application.

## Linting & formatting

- ESLint flat config (`eslint.config.mjs`) combines `@eslint/js`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, and `eslint-plugin-react-refresh`, with `eslint-config-prettier` to disable conflicting rules.
- React version detection is configured globally (`settings.react.version = 'detect'`).
- Prettier 3 is configured via `.prettierrc.json`. Update this file to tweak formatting preferences.

## Upgrading

- Keep dependencies current with `npm outdated` or `npx npm-check-updates`.
- Run `npm install` after upgrading Tailwind or Rsbuild to ensure peer dependencies (e.g., `@tailwindcss/postcss`) stay aligned.
- After package updates, run `npm run lint` and `npm run build` to catch integration issues early.

## Troubleshooting

- **Tailwind plugin errors:** Confirm `@tailwindcss/postcss` is installed and referenced in `postcss.config.mjs`.
- **Routing issues in production:** Ensure your hosting environment rewrites unknown routes to `index.html`.
- **Husky not running:** Re-run `npm run prepare` after cloning or if `.husky/_/husky.sh` is missing.

## Further reading

- [Rsbuild documentation](https://rsbuild.rs)
- [Tailwind CSS docs](https://tailwindcss.com)
- [React Router docs](https://reactrouter.com)
- [ESLint flat config reference](https://eslint.org/docs/latest/use/configure/configuration-files-new)
