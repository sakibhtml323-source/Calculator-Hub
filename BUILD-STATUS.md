# 10,000-calculator build status

## Current scope
- **400 calculators across 40 categories**, each with a distinct catalog ID and stable route slug.
- This increment adds 100 tools across environment/climate, acoustics, optics/photography, water/hydrology, education, project operations, ecommerce, personal budgeting, food/nutrition, and electronics.
- Static GitHub Pages routes and sitemap cover all 400 calculator routes plus 8 main pages.
- All 400 catalog IDs are exercised by the regression smoke test.

## Automated validation
- Latest GitHub Actions run: **58/58 test groups passed**, run #64, Node.js.
- Representative expected-value tests cover IDs 1–400 across all 40 categories.
- Additional checks cover catalog and slug uniqueness, calculator smoke execution, selected invalid inputs, calculator page asset paths, and all 400 sitemap routes.

## Limitations
Representative expected-value cases are not exhaustive verification of every input, boundary, unit convention, or domain assumption. Browser UI, accessibility, precision, and specialist review remain. The 10,000-calculator target is incomplete. This branch is a draft PR and is not published on the default branch.
