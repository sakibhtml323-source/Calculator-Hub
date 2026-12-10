# 10,000-calculator build status

## Current scope
- **300 calculators across 30 categories**, with stable unique route slugs.
- Testable calculation API; numeric and raw text/date/unit/list inputs are mapped explicitly.
- Corrected input mapping and formulas across the original 200 calculators.
- Added 100 new tools across chemistry, astronomy, mechanical engineering, renewable energy, real estate, logistics, advanced statistics, sports, manufacturing, and investing.
- Binary, hexadecimal, and octal arithmetic supports +, -, *, and integer division.
- IPv4 subnetting accepts CIDR prefixes and contiguous dotted masks.
- Kitchen mass and volume units are separated; density-dependent conversions are rejected.
- Polynomial derivative and definite-integral calculations use descending-power coefficients and entered bounds.
- Calorie and macro outputs refined; algebra expression evaluation is distinct from linear equation solving.

## Automated validation
- Latest GitHub Actions run: **47/47 test groups passed**, run #49.
- Representative expected-value checks cover **all 300 calculator IDs**, grouped across all 30 categories.
- A separate smoke test invokes all 300 IDs and checks for usable results and finite numeric outputs.
- Additional invalid-input and edge-case checks cover denominators, rates, probabilities, standard deviations, polygons, logarithms, subnet masks, and quadratic equations.

## Limitations
One representative expected-value case per calculator does not prove correctness for every possible input, unit convention, or real-world assumption. Broader boundary, precision, browser-interface, accessibility, and domain-specific validation is still needed. The 10,000-calculator target is not complete, and this branch is not live on the default branch.
