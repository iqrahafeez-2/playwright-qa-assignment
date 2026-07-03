# QA Automation Assignment – Playwright

## Project Overview

This project contains automated end-to-end tests for the Sauce Demo website using Playwright with JavaScript.

## Technologies Used

* Playwright
* JavaScript
* Node.js

## Project Structure

```
tests/
├── login.spec.js
├── cart.spec.js
└── checkout.spec.js

bug-reports/
└── bug-report.md
```

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Running Tests

Run all tests:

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

## Test Coverage

* Successful Login
* Invalid Password Login
* Locked User Login
* Add Two Products to Cart
* Remove Product from Cart
* Sort Products by Price (Low to High)
* Complete Checkout
* Checkout Validation

## Bug Reports

Bug reports are available in the `bug-reports` folder.
