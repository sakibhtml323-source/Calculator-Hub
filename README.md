# Calculator Hub

Static browser-based calculator directory. Calculations run locally; no backend or account is required.

## Current build status

The active expansion branch contains **400 calculators across 40 categories**. Each has a distinct catalog ID and route slug. The 10,000-calculator target remains in progress and is not published on the default branch.

## Run locally

Open `index.html` in a browser or serve the directory with a static file server. No build step or runtime dependency is required.

## GitHub Pages

1. Open repository **Settings → Pages**.
2. Select **Deploy from a branch**, branch `main`, folder `/ (root)`, then save.
3. The site uses root-relative assets and query-based calculator routes for GitHub Pages project hosting.
4. Update canonical metadata and sitemap URLs if using a custom domain.

## Key files

- `index.html`, `calculators.html`, `categories.html`: home, directory, and category browsing.
- `calculator.html?calc=slug`: shared calculator page; each tool has a unique slug.
- `assets/js/app.js`: catalog, validation, calculation logic, and UI.
- `tests.html`: browser-side regression page.
- `tests/calculators.test.cjs`: Node.js expected-value and regression tests.
- `.github/workflows/calculator-tests.yml`: CI workflow.
- `BUILD-STATUS.md`: current scope and validation limitations.
- `sitemap.xml`, `robots.txt`: crawl metadata.

## Testing and limitations

GitHub Actions runs representative expected-value tests for each calculator ID, smoke tests, and selected invalid-input cases. Representative tests do not prove correctness for every input, unit convention, or domain assumption. Browser testing and domain review remain necessary. Health, finance, engineering, and real-world estimates are informational, not professional advice.

Inputs are processed locally. Optional history and preferences use browser local storage; entered values are not intentionally saved.
