# 10,000-calculator build status

## Verified baseline

- The current registry contains 200 entries in 20 categories.
- This branch makes every calculator route unique by appending its stable numeric registry ID to its slug. This fixes collisions where different categories reused a title such as “Distance Calculator”.
- A browser-based catalog integrity page checks the registered count, unique IDs, unique slugs, required metadata, and category count.

## Important limitation

The structural checks do **not** verify numerical correctness of every formula. Several existing calculators still need formula-by-formula review, clearer assumptions, and independent expected-value tests. The 10,000-tool target is **not complete** and must not be advertised as complete until 10,000 genuinely distinct, working tools and their tests exist.

## Build sequence

1. Stabilize and independently test the existing 200 calculators.
2. Replace generic descriptions and formula labels with explicit methods, units, and assumptions.
3. Add additional calculators in reviewed batches with expected-value, boundary, invalid-input, and regression tests.
4. Generate unique routes, metadata, sitemap entries, and category navigation from the verified registry.
5. Run browser, accessibility, mobile, and GitHub Pages deployment checks before release.
