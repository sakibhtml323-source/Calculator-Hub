# 10,000-calculator build status

## Current scope
- 200 calculators in 20 categories; every route slug is unique.
- Calculator engine is exposed for regression testing.
- Form parsing preserves date, unit, text, and comma-separated list inputs by calculator ID.
- Required blank fields and non-finite numeric results are rejected.
- High-impact formula errors have been corrected across finance, salary, health, dates, construction, education, geometry, electrical, travel, cooking, agriculture, advanced mathematics, and lifestyle.
- Binary/hex/octal arithmetic supports +, -, *, and integer division with strict input validation.
- IPv4 subnetting accepts CIDR prefixes and contiguous dotted subnet masks.
- Kitchen conversions separate mass and volume; density-dependent g↔ml conversions are rejected rather than guessed.
- Polynomial differentiation/integration now interpret coefficients in descending-power order and integrate over the entered bounds.

## Automated tests
- Node built-in regression suite covers selected known-answer cases across many categories.
- GitHub Actions workflow is present on the feature branch. No Actions check run has yet been returned for the current branch commit, so CI execution is not claimed.

## Limitations
- The selected suite does not certify all 200 formulas or every edge case.
- Every calculator still needs its own expected-value test and clear formula/units/assumptions review.
- The 10,000-calculator target is not complete.

## Next stages
1. Get the regression suite running in CI and resolve all failures.
2. Finish one-by-one formula, field, unit, and boundary validation for all 200 existing tools.
3. Add new calculators only in verified batches with unique functions and expected-value tests.
4. Generate URLs, navigation, metadata, and sitemap from the verified registry.
