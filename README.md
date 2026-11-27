# Calculator Hub

A static, browser-based calculator directory. Hosted content is served from GitHub Pages; calculations run locally in the browser. No backend or account is required.

## Status and scope

This implementation provides a data-driven catalog of 200 calculators in 20 categories. Calculator routing uses `calculator.html?calc=<slug>` to work on GitHub Pages without server rewrites. The calculators are estimates where unit conventions or real-world assumptions vary; check each tool's displayed field units. Health, finance, engineering and agricultural tools are informational, not professional advice.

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
- `tests.html`: in-browser static calculation regression checks. Open it directly to run the included checks.
- `sitemap.xml`, `robots.txt`: crawl metadata.

## Privacy and limitations

Inputs are processed locally. The app persists only recent calculator IDs and display preference in local storage; it does not persist entered values. Browser storage may be unavailable, in which case those optional features may not persist. Results should not replace professional medical, financial, construction, or electrical advice.

## Testing

Open `tests.html` in a browser and inspect the pass/fail summary. The checks are source-controlled but have not been executed by the GitHub file-editing tools used to create this repository. Do not treat documented tests as passed until run in a browser.
