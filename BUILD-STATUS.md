# 10,000-calculator build status

## Current verified scope
- Baseline registry: 200 calculators in 20 categories.
- Unique route slugs include each stable registry ID.
- Catalog integrity checks cover count, unique IDs/slugs, metadata, and category count.
- The app exposes a read-only catalog and calculation function for regression testing.
- Input parsing preserves text, date, list, and unit fields by calculator ID.
- Binary, hexadecimal, and octal arithmetic supports +, -, *, and integer division with strict digit validation and BigInt arithmetic.
- Empty form inputs are rejected; non-finite numeric results are blocked.
- Polynomial differentiation and definite integration use descending-power coefficients and the selected interval.

## Automated coverage
A Node.js built-in test suite covers selected known-answer cases across multiple categories. GitHub Actions is configured to run it for pull requests and pushes. This suite is not exhaustive.

## Important limitations
- The suite does not certify all 200 formulas or every boundary condition.
- Several existing formulas, labels, assumptions, and input models still require calculator-by-calculator review.
- The 10,000-tool target is not complete and must not be advertised as complete until 10,000 genuinely distinct calculators and their numerical tests exist.

## Next stages
1. Run CI and fix all regression failures.
2. Audit every existing calculator's formula, field labels, units, boundary conditions, and expected result.
3. Replace placeholder descriptions and formula labels with explicit methods and assumptions.
4. Add distinct calculators in reviewed batches with expected-value and invalid-input tests.
5. Generate routes, category navigation, metadata, and sitemap from the verified registry.
6. Run browser, accessibility, mobile, and GitHub Pages deployment checks before release.
