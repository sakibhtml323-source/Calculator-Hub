# Calculator Hub

A static, browser-based calculator directory. Hosted content is served from GitHub Pages; calculations run locally in the browser. No backend or account is required.

## Status and scope

The current build branch contains **300 calculators across 30 categories**. Calculator routing uses `calculator.html?calc=<slug>` to work on GitHub Pages without server rewrites. Each calculator has a distinct catalog ID and route slug. Results are estimates where unit conventions or real-world assumptions vary; check each tool's displayed field units. Health, finance, engineering and agricultural tools are informational, not professional advice.

The 10,000-calculator expansion is in progress. The current 300-tool catalog is not yet 10,000 tools and is not published on the default branch.

## Run locally

Open `index.html` in a browser, or serve this directory with any static file server. No build step or runtime dependency is required. Search, category browsing and calculator links are client-side.

## GitHub Pages

1. Open repository **Settings → Pages**.
2. Select **Deploy from a branch**, branch `main`, folder `/ (root)`, then save.
3. Wait for Pages to publish. The project is intended to work under the `/Calculator-Hub/` repository path; all navigation links are relative to the current document.
4. If using a custom domain, change the canonical metadata and sitemap URL to the site's actual public origin.

## Files

- `index.html`, `calculators.html`, `categories.html`: home, searchable directory and categories.
- `calculator.html?calc=slug`: shared calculator page; each slug is a distinct tool route.
- `assets/js/app.js`: catalog, validation, calculation logic and UI.
- `assets/css/styles.css`: responsive styles and theme.
- `tests.html`: in-browser regression page; it should still be run in a real browser before release.
- `tests/calculators.test.cjs`: Node.js regression suite with expected-value checks for all 300 calculator IDs.
- `.github/workflows/calculator-tests.yml`: GitHub Actions test workflow.
- `BUILD-STATUS.md`: current scope, validation results and remaining limitations.
- `sitemap.xml`, `robots.txt`: crawl metadata.

## Privacy and limitations

Inputs are processed locally. The app persists only recent calculator IDs and display preference in local storage; it does not persist entered values. Browser storage may be unavailable, in which case those optional features may not persist. Results should not replace professional medical, financial, construction, or electrical advice.

## Testing

The Node.js suite is run by GitHub Actions. The latest successful run on this branch is **47/47 test groups passed** (run #49), including representative expected-value tests and smoke execution for all 300 calculator IDs. One expected-value case per calculator is not exhaustive testing of every input, unit, edge case or real-world assumption. The separate `tests.html` page still requires manual browser verification.
