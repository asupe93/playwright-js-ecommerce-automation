# Test Plan — SauceDemo E-commerce Application

## Scope

End-to-end UI tests for authentication, inventory, cart, and checkout workflows on the public SauceDemo training application.

## Test scenarios

| ID | Scenario | Expected result |
|---|---|---|
| AUTH-001 | Login with valid user credentials | User lands on the Products inventory page |
| AUTH-002 | Login with invalid credentials | A credentials error is displayed |
| AUTH-003 | Login with a locked-out account | A locked-out error is displayed |
| AUTH-004 | Submit login with an empty username | A required-field validation message is displayed |
| INV-001 | Open inventory page | Six products are displayed |
| INV-002 | Sort products by price ascending | Prices appear in ascending order |
| INV-003 | Add and remove a product | Cart badge reflects the cart contents |
| CART-001 | Add an inventory product to the cart | The cart displays the selected product |
| CHK-001 | Complete checkout using valid customer details | Order confirmation is displayed |
| CHK-002 | Continue checkout without first name | First-name validation is displayed |

## Test design

- Page Object Model to isolate locators and page actions.
- Shared Playwright fixtures for reusable page objects.
- Data-driven credentials kept separate from test logic.
- Web-first assertions and locator-based waits; no hard-coded sleeps.
- Chromium, Firefox, and WebKit projects for cross-browser coverage.
- Screenshots, video, and traces retained on test failures.
- GitHub Actions runs the suite on pushes and pull requests.

## Entry / execution notes

- Node.js 22 or later and npm are required.
- Install the project dependencies and the Playwright browser binaries before running tests.
- The test target is a third-party public demo site, not a production system. Availability or markup changes outside this repository may cause tests to fail.
