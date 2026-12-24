# Playwright JavaScript E-commerce Automation

A portfolio-ready end-to-end test automation framework using **Playwright Test + JavaScript (ES modules)**. The suite covers authentication, product inventory, cart operations, and checkout on the public SauceDemo training application.

> **Environment note:** SauceDemo is a third-party demo site. This repository does not own or control its uptime or UI. The credentials in this project are public demo credentials only; never put private or production credentials in source control.

## Tech stack

- JavaScript (ES modules) and Node.js 22+
- Playwright Test `@playwright/test`
- Page Object Model (POM)
- Reusable fixtures and test data
- Web-first assertions and auto-waiting
- Chromium, Firefox, and WebKit
- HTML report, screenshots, video, and trace on failure
- GitHub Actions CI for pushes and pull requests

## Coverage

| Area | Scenarios |
|---|---|
| Authentication | Valid login, invalid credentials, locked-out user, required username |
| Inventory | Product count, ascending price sort, add/remove product |
| Cart | Cart contains selected product |
| Checkout | Successful order, required first-name validation |

See [`TEST_PLAN.md`](TEST_PLAN.md) for the scenario-level test plan.

## Project structure

```text
playwright-js-ecommerce-automation/
├── .github/workflows/playwright.yml
├── src/
│   ├── fixtures/testFixtures.js
│   ├── pages/
│   │   ├── LoginPage.js
│   │   ├── InventoryPage.js
│   │   ├── CartPage.js
│   │   └── CheckoutPage.js
│   └── test-data/credentials.js
├── tests/
│   ├── authentication.spec.js
│   ├── inventory.spec.js
│   └── cart-checkout.spec.js
├── .env.example
├── .gitignore
├── package.json
├── playwright.config.js
├── TEST_PLAN.md
└── README.md
```

## Prerequisites

1. Install [Node.js](https://nodejs.org/) 22 or later.
2. Install [Git](https://git-scm.com/downloads) (for publishing to GitHub).
3. Open this folder in VS Code or a terminal.

## Install and run

```bash
npm install
npx playwright install
npm test
```

Run a single browser:

```bash
npm run test:chromium
npm run test:firefox
npm run test:webkit
```

Run tests in a visible browser, use interactive UI mode, or debug step-by-step:

```bash
npm run test:headed
npm run test:ui
npm run test:debug
```

Open the HTML report after a run:

```bash
npm run report
```

The project runs against `https://www.saucedemo.com` by default. Set `BASE_URL` to override the base URL in your shell when using another compatible test environment.

**Windows PowerShell example:**

```powershell
$env:BASE_URL="https://www.saucedemo.com"
npm test
```

## Framework design

- **Page Object Model:** Locators and page actions stay in page classes, separating them from assertions and test intent.
- **Fixtures:** Each test gets Playwright's isolated browser context/page and shared page objects.
- **Data separation:** Demo credentials and checkout data are stored under `src/test-data`.
- **Reliable synchronization:** Tests use locator actions and retrying assertions rather than fixed sleeps.
- **Debug artifacts:** Failed tests can retain screenshots, video, and trace files in `test-results/`.
- **CI:** GitHub Actions installs Node, browser dependencies, runs the suite, and uploads the HTML report as an artifact.

## GitHub publishing steps

1. Create a new **public** repository on GitHub named `playwright-js-ecommerce-automation` (or another name you prefer). Do not initialize it with a README because this project already has one.
2. Extract this ZIP and open a terminal in the extracted folder.
3. Run:

```bash
git init
git add .
git commit -m "Add Playwright JavaScript automation framework"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/playwright-js-ecommerce-automation.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. If Git is already initialized or the remote already exists, don't repeat those commands blindly; inspect `git status` and `git remote -v` first.

## Portfolio tips

- Run the tests locally and check the report before presenting the project as completed.
- Add a screenshot of the HTML report to the repository README after you have a real test run.
- Keep the README accurate; do not claim a test passed until you have run it.
- Explain this project in interviews as a demo application framework. Do not describe it as a framework delivered for a real client.

## Official documentation

- [Playwright installation and running tests](https://playwright.dev/docs/intro)
- [Playwright reporters](https://playwright.dev/docs/test-reporters)
- [Playwright GitHub Actions CI](https://playwright.dev/docs/ci-intro)
