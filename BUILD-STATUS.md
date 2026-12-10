# 10,000-calculator build status

## Current scope
- 200 calculators across 20 categories, with stable unique route slugs.
- Testable calculation API; numeric and raw text/date/unit/list inputs are mapped explicitly.
- Corrected input mapping and formulas across finance, business, salary, health, dates, construction, education, statistics, geometry, physics, electrical, digital, travel, cooking, agriculture, advanced mathematics, and lifestyle.
- Binary, hexadecimal, and octal arithmetic supports +, -, *, and integer division.
- IPv4 subnetting accepts CIDR prefixes and contiguous dotted masks.
- Kitchen mass and volume units are separated; density-dependent conversions are rejected.
- Polynomial derivative and definite-integral calculations use descending-power coefficients and entered bounds.
- Calorie and macro outputs refined; algebra expression evaluation is distinct from linear equation solving.

## Automated validation
- Latest GitHub Actions run: **37/37 test groups passed**, run #41.
- Independent representative expected-value checks now cover **all 200 calculator IDs**, grouped by the 20 catalog categories.
- A separate representative-input smoke test invokes all 200 IDs and checks for usable results and finite numeric outputs.
- Additional invalid-input and edge-case checks cover denominators, rates, probabilities, standard deviations, polygons, logarithms, subnet masks, and quadratic equations.

## Limitations
One representative expected-value case per calculator does not prove correctness for every possible input, unit convention, or real-world assumption. Broader boundary, precision, browser-interface, accessibility, and domain-specific validation is still needed. The 10,000-calculator target is not complete, and this branch is not live on the default branch.
