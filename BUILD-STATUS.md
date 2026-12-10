# 10,000-calculator build status

## Current scope
- 200 calculators in 20 categories; route slugs include stable registry IDs.
- The calculation engine exposes a read-only catalog and test API.
- Text, date, unit, and list fields are preserved by calculator ID.
- Required blank fields and non-finite numeric results are rejected.
- High-impact formula errors corrected across finance, salary, health, dates, construction, education, geometry, electrical, travel, cooking, agriculture, advanced mathematics, and lifestyle.
- Binary, hexadecimal, and octal arithmetic supports +, -, *, and integer division with strict digit validation.
- IPv4 subnetting accepts CIDR prefixes and contiguous dotted masks.
- Kitchen mass and volume units are separated; density-dependent g-to-ml conversions are rejected.
- Polynomial derivatives and integrals use descending-power coefficients and entered integration bounds.

## Regression coverage
Node's built-in test runner covers selected expected-value examples across many categories. A GitHub Actions workflow is intended to run the suite; CI execution is not yet confirmed.

## Limitations
This is not exhaustive verification of all 200 calculators. Each calculator still needs an individual formula, field, unit, boundary, and expected-result review. The 10,000-calculator target is not complete.
