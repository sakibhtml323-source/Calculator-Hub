# 10,000-calculator build status

## Current verified scope
- Baseline registry: 200 calculators in 20 categories.
- Unique route slugs include each stable registry ID.
- Catalog integrity test page checks count, unique IDs/slugs, metadata, and category count.
- The app exposes a read-only catalog and calculation function for regression testing.
- Form input parsing now preserves text/unit/list/date fields rather than attempting to coerce every field to a number.

## Selected regression coverage
The browser test page includes known-answer checks for representative arithmetic, percentage, fraction, BMI, date validation, unit conversion, statistics, geometry, physics, electrical, digital, marketing, travel, cooking, and algebra calculations.

## Important limitations
- This is a selected regression suite, not exhaustive verification of all 200 formulas.
- Several existing calculator formulas, labels, assumptions, and input models still require review. Passing selected tests must not be described as a 100% accuracy guarantee.
- The 10,000-tool target is not complete and must not be advertised as complete until 10,000 genuinely distinct calculators and their numerical tests exist.

## Next stages
1. Audit every existing calculator's formula, field labels, units, boundary conditions, and expected result.
2. Replace placeholder descriptions and formula labels with explicit methods and assumptions.
3. Add distinct calculators in reviewed batches with expected-value and invalid-input tests.
4. Generate routes, category navigation, metadata, and sitemap from the verified registry.
5. Run browser, accessibility, mobile, and GitHub Pages deployment checks before release.
