# React + TypeScript + Vite

## Launch feature flags

Pages that are still templates are switched off in `src/config/features.ts`.
While a speciality flag is `false`:

- `/specialities/<slug>` renders the existing 404 page with a `noindex` robots
  meta and no canonical URL;
- the page is removed from the header dropdown, footer, specialities directory,
  home page, doctor page and `public/sitemap.xml`.

Set a flag to `true` only after the page has been reviewed (content, clinical
accuracy, English + Kannada copy, responsive layout), and update
`public/sitemap.xml`, `src/config/seo.json` and `public/_redirects` in the same
change.

## Route SEO and static HTML shells

Each indexable route needs its title, description and self-referencing
canonical URL in the initial HTML response, not only after React runs. The
shared metadata lives in `src/config/seo.json` and is used by the page
components (`SeoHead`) and by `scripts/generate-route-html.mjs`.

`npm run build` runs the generator after Vite. It writes route-specific shells
to `dist/route-shells/`, serves them through the rewrites in `public/_redirects`
and gives them an HTML `Content-Type` via the generated `dist/_headers`. Keep
the sitemap, SEO metadata, route list and `_redirects` entries in sync when a
route is added, removed or toggled behind a feature flag.

## Google reviews

The "Patient Experiences & Reviews" section on the home page renders a
committed snapshot of the hospital's Google listing. Visitors make no API
requests: the data is static JSON in the bundle, so there is no key, no
third-party script and no consent requirement at runtime.

- Snapshot: `src/data/googleReviews.json` (empty by design until fetched).
- Types and read-only accessors: `src/data/googleReviews.ts`.
- Fetch script: `npm run reviews:fetch`
  (`scripts/fetch-google-reviews.mjs`, Places API (New), two calls per run).

The script reads the key from `GOOGLE_PLACES_API_KEY` or from a git-ignored
`frontend/.env.local`. Never prefix it with `VITE_`: Vite inlines those into
the public bundle.

Behaviour when the snapshot is empty or the key is missing:

- the script prints a warning, keeps the existing snapshot and exits `0`, so a
  deploy never fails;
- the section is omitted from the page. It never falls back to placeholder or
  invented reviews.

Google returns at most five reviews per place and chooses which ones, so the
section shows those five verbatim plus the live aggregate rating and a link to
the full listing. Review text is never edited or translated; only the heading,
buttons and disclaimer are bilingual.

Keep the snapshot fresh (Google caps how long Places content may be stored).
After fetching, commit the JSON and review the diff before deploying.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
