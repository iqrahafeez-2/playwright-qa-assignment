# Bug Report 1

## Title

Incorrect product images displayed for `problem_user`

## Severity

Medium

## Environment

* Website: https://www.saucedemo.com/
* Browser: Chromium (Playwright)
* User: `problem_user`

## Steps to Reproduce

1. Open the Sauce Demo website.
2. Log in using `problem_user` with password `secret_sauce`.
3. Navigate to the Products page.
4. Observe the product images.

## Expected Result

Each product should display its correct image.

## Actual Result

Some product images are incorrect or duplicated and do not match the product they represent.

---

# Bug Report 2

## Title

Application experiences significant performance delays for `performance_glitch_user`

## Severity

Medium

## Environment

* Website: https://www.saucedemo.com/
* Browser: Chromium (Playwright)
* User: `performance_glitch_user`

## Steps to Reproduce

1. Open the Sauce Demo website.
2. Log in using `performance_glitch_user` with password `secret_sauce`.
3. Navigate through the application.
4. Add products to the cart and proceed through checkout.

## Expected Result

Pages should load within a reasonable time and user interactions should respond promptly.

## Actual Result

Login, product loading, page navigation, and checkout exhibit noticeable delays, making the application feel slow and affecting the user experience.
