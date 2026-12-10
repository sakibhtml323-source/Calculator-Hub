# 10,000-calculator build status

## Current scope
- **500 calculators across 50 categories**, each with a distinct catalog ID and stable route slug.
- Latest 100-tool batch adds civil engineering, human resources, transportation, insurance, gardening, data infrastructure, digital marketing, event planning, materials, and business planning.
- GitHub Pages sitemap lists all 500 calculator routes plus 8 main pages.
- Regression smoke tests invoke all 500 catalog IDs.

## Automated validation
- Latest GitHub Actions run: **68/68 test groups passed**, run #70.
- Representative expected-value checks cover IDs 1–500 across all 50 categories.
- CI checks catalog ID and slug uniqueness, all-ID smoke execution, selected invalid inputs, calculator asset paths, and sitemap routes.
- Additional invalid-input checks were added for friction coefficient, claim probability, break-even margin ratio, and customer churn.

## Limitations
Representative expected-value cases are not exhaustive verification of every input, boundary, unit convention, or domain assumption. Browser UI, accessibility, precision, and specialist review remain. The 10,000-calculator target is incomplete. This branch is a draft PR and is not published on the default branch.
