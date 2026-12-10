# 10,000-calculator build status

## Current scope
- 200 registered calculators across 20 categories.
- Unique routes, catalog test API, and ID-specific raw-input parsing.
- Empty required fields are rejected; non-finite numeric results are blocked.
- Binary, hexadecimal, and octal arithmetic uses strict digit validation and BigInt operations.
- Corrected multiple formulas that had mistakenly used the category index instead of a calculator's third input, including salary, construction, weighted grades, geometry, electricity cost, travel, cooking, agriculture, and lifestyle tools.
- Corrected savings/interest, polynomial differentiation/integration, body-fat RFM and ideal-weight calculations.

## Tests
- Added Node's built-in test runner and GitHub Actions workflow.
- The suite includes selected known-answer checks across the categories. It still needs to be executed in CI and expanded to cover all 200 tools.

## Limitations
- These corrections do not mean all 200 calculators are fully verified.
- Some calculators still need formula/field review, clear units, range validation, and independent expected-value tests.
- The 10,000-calculator target is not complete. Do not advertise 10,000 until 10,000 distinct, tested calculators exist.

## Next
1. Execute CI and fix test failures.
2. Continue per-calculator formula audit and add one expected-value test for every calculator.
3. Add new tools only in tested batches, then generate routes, sitemap, and SEO metadata from the verified registry.
