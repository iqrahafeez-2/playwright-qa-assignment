# QA Automation Assignment – Playwright

## Project Overview

This project contains an automated end-to-end test suite for the Sauce Demo application using **Playwright** with **JavaScript**.

The assignment covers login validation, cart functionality, product sorting, checkout flow, and checkout form validation.

---

## Technologies Used

* Playwright
* JavaScript
* Node.js

---

## Prerequisites

Before running the project, ensure the following are installed:

* Node.js
* npm

---

## Project Structure

```text
tests/
├── login.spec.js
├── cart.spec.js
└── checkout.spec.js

bug-reports/
└── bug-report.md

.github/
└── workflows/
    └── playwright.yml
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Install project dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

---

## Running the Tests

Run the complete test suite:

```bash
npx playwright test
```

Run a specific test file:

```bash
npx playwright test tests/login.spec.js
```

View the HTML report:

```bash
npx playwright show-report
```

---

## Automated Test Coverage

The project includes automated tests for the following scenarios:

* Successful login using `standard_user`
* Failed login using an incorrect password
* Login attempt using `locked_out_user`
* Add two products to the shopping cart
* Remove a product from the shopping cart
* Verify products are sorted by **Price (Low to High)**
* Complete the full checkout process
* Validate required checkout fields

---

## Manual Testing

Manual exploratory testing was performed using:

* `problem_user`
* `performance_glitch_user`

The identified issues are documented in:

```text
bug-reports/bug-report.md
```

---

## Bonus Task

A GitHub Actions workflow (`playwright.yml`) has been included to automatically execute the Playwright test suite on GitHub.

---

## Browser Used

The automated tests were developed and executed using the Chromium browser.
