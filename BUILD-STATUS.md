# 10,000-calculator build status

## Current scope
- 200 calculators across 20 categories, with stable unique route slugs.
- Testable catalog and calculation API.
- Text, date, unit, list, and pet-type fields are preserved by calculator ID.
- Blank required fields and non-finite numeric results are rejected.
- Formula fixes across finance, salary, health, dates, construction, education, geometry, electrical, travel, cooking, agriculture, advanced mathematics, and lifestyle.
- Binary, hexadecimal, and octal arithmetic supports +, -, *, and integer division.
- IPv4 subnetting accepts CIDR prefixes and contiguous dotted masks.
- Kitchen mass and volume units are separated; density-dependent conversions are rejected.
- Polynomial derivative/integral logic uses descending-power coefficients and entered bounds.
- Selected edge-case validation added for fractions, rounding, compounding, probability, z-scores, polygons, logarithms, and quadratic equations.

## Automated validation
- GitHub Actions Node.js regression workflow completed successfully.
- Latest successful run: 11/11 test groups passed.
- Coverage includes selected expected-value and invalid-input cases across the existing catalog.

## Limitations
The 11 test groups are selected regression coverage, not exhaustive verification of all 200 calculators. Every calculator still needs its own expected-value test, field/unit review, and boundary checks. The 10,000-calculator target is not complete.
