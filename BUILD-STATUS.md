# 10,000-calculator build status

## Current scope
- **300 calculators across 30 categories**, with unique route slugs.
- Added 100 distinct tools across chemistry, astronomy, mechanical engineering, renewable energy, real estate, logistics, advanced statistics, sports, manufacturing, and investing.
- Corrected input mapping and formulas across the original 200 calculators.
- Testable calculation API with numeric and raw text/date/unit/list inputs mapped by calculator ID.
- Binary, hexadecimal, and octal arithmetic supports +, -, *, and integer division.
- IPv4 subnetting accepts CIDR prefixes and contiguous dotted masks.
- Kitchen mass and volume units are separated; density-dependent conversions are rejected.
- Polynomial derivative and definite-integral calculations use descending-power coefficients and entered bounds.
- Calorie and macro outputs refined; algebra expression evaluation is distinct from linear equation solving.

## SEO and navigation
- Fixed root-relative asset and navigation paths on the shared calculator page.
- Calculator pages now set their own title, meta description, and query-specific canonical URL.
- Sitemap contains **308 URLs**: 8 main/static pages plus all 300 calculator routes.
- Home, directory, and category page counts now match the 300-tool, 30-category catalog.

## Automated validation
- Latest GitHub Actions run: **48/48 test groups passed**, run #53.
- Representative expected-value checks cover all **300 calculator IDs** across all 30 categories.
- A separate smoke test invokes all 300 IDs and checks for usable results and finite numeric outputs.
- Additional invalid-input, SEO route, sitemap, and edge-case checks are included.

## Limitations
One representative expected-value case per calculator does not prove correctness for every possible input, unit convention, or real-world assumption. Broader boundary, precision, browser-interface, accessibility, and domain-specific validation is still needed. The 10,000-calculator target is not complete, and this branch is not live on the default branch.
