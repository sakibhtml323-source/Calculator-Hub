# 10,000-calculator build status

## Current scope
- 200 calculators across 20 categories, with stable unique route slugs.
- Testable catalog and calculation API.
- Per-calculator parsing for text, date, unit, list, and pet-type fields.
- Blank required fields and non-finite numeric results are rejected.
- Formula fixes across finance, salary, health, dates, construction, education, geometry, electrical, travel, cooking, agriculture, advanced mathematics, and lifestyle.
- Binary/hex/octal arithmetic supports +, -, *, and integer division.
- IPv4 subnetting accepts CIDR prefixes and contiguous dotted masks.
- Kitchen mass and volume are separate; density-dependent conversions are rejected.
- Added bounds checks for selected formulas and fixed polynomial derivative/integral logic.

## Automated tests
Node's built-in test runner covers selected expected-value and invalid-input cases. GitHub Actions workflow includes push, pull-request, and manual triggers. A workflow run has not yet been confirmed.

## Limitations
This is not exhaustive verification of all 200 calculators. Each still needs its own formula, field, unit, boundary, and expected-result review. The 10,000-calculator target is not complete.
