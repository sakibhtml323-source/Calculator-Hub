# 10,000-calculator build status

## Current scope
- **510 calculators across 51 categories**, each with a distinct catalog ID and stable route slug.
- Latest batch adds healthcare operations metrics: wait time, bed occupancy, appointment no-shows/utilization, length of stay, staffing ratio, inventory days, revenue per visit, readmission, and equipment utilization.
- GitHub Pages sitemap lists all 510 calculator routes plus 8 main pages.
- Regression smoke tests invoke all 510 catalog IDs.

## Automated validation
- Prior 500-calculator milestone: GitHub Actions run #70 passed **68/68 test groups**.
- New healthcare operations expected-value tests cover IDs 501–510.
- CI checks catalog ID and slug uniqueness, all-ID smoke execution, selected invalid inputs, calculator asset paths, and sitemap routes.

## Limitations
Representative expected-value cases are not exhaustive verification of every input, boundary, unit convention, or domain assumption. Healthcare metrics depend on local definitions and reporting windows; use consistent facility definitions. Browser UI, accessibility, precision, and specialist review remain. The 10,000-calculator target is incomplete. This branch is a draft PR and is not published on the default branch.
