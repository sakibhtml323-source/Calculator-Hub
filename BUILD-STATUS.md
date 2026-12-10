# 10,000-calculator build status

## Current scope
- 200 calculators across 20 categories, with stable unique route slugs.
- Testable calculation API; numeric and raw text/date/unit/list inputs are mapped explicitly.
- Formula and input-mapping corrections across finance, business, salary, health, dates, construction, education, statistics, geometry, physics, electrical, digital, travel, cooking, agriculture, advanced mathematics, and lifestyle.
- Binary, hexadecimal, and octal arithmetic supports +, -, *, and integer division.
- IPv4 subnetting accepts CIDR prefixes and contiguous dotted masks.
- Kitchen mass and volume units are separated; density-dependent conversions are rejected.
- Polynomial derivative and definite-integral calculations use descending-power coefficients and entered bounds.
- Selected edge-case validation added for denominators, rates, probabilities, standard deviations, polygons, logarithms, and quadratic equations.
- Refined calorie and macro outputs; the algebra calculator now evaluates ax + b separately from the linear equation solver.

## Automated validation
- Latest GitHub Actions run: **16/16 test groups passed**, run #37.
- A representative-input smoke test invokes **all 200 calculator IDs** and checks for a usable result object and finite numeric outputs.
- Additional tests check selected independently calculated expected values and invalid-input cases across multiple categories.

## Limitations
The 200-calculator smoke test confirms that each ID executes with representative inputs; it does not prove every formula is correct for every input. Expected-value, boundary, unit, assumptions, and browser-interface tests still need broader per-calculator coverage. The 10,000-calculator target is not complete, and the current branch is not live on the default branch.
