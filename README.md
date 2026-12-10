# Calculator Hub

Static browser-based calculator directory. Calculations run locally; no backend or account is required.

## Current build status

The active expansion branch contains **500 calculators across 50 categories**. Each calculator has a distinct catalog ID and route slug. The 10,000-calculator target remains in progress and is not published on the default branch.

## Run locally

Open `index.html` in a browser or serve the directory with a static file server. No build step or runtime dependency is required.

## GitHub Pages

1. Open repository **Settings → Pages**.
2. Select **Deploy from a branch**, branch `main`, folder `/ (root)`, then save.
3. The site uses root-level assets and query-based calculator routes for GitHub Pages project hosting.
4. Update canonical metadata and sitemap URLs if using a custom domain.

## Key files

- `index.html`, `calculators.html`, `categories.html`: home, directory, and category browsing.
- `calculator.html?calc=slug`: shared calculator page with unique slugs.
- `assets/js/app.js`: catalog, validation, calculation logic, and UI.
- `tests.html`: browser-side regression page.
- `tests/calculators.test.cjs`: Node.js expected-value and regression tests.
- `.github/workflows/calculator-tests.yml`: CI workflow.
- `BUILD-STATUS.md`: current scope and validation limitations.
- `sitemap.xml`, `robots.txt`: crawl metadata.

## Testing and limitations

GitHub Actions tests representative expected values for each catalog ID, smoke-executes every calculator, and checks selected invalid inputs and SEO routes. Representative tests are not exhaustive proof across all inputs, units, or assumptions. Browser testing and domain review remain necessary. Health, finance, engineering, and real-world estimates are informational, not professional advice.

Inputs are processed locally. Optional history and preferences use browser local storage; entered values are not intentionally saved.
