# Bug Reports

## Bug ID: BUG-001

### Title

Incorrect product images displayed for `problem_user`

### Severity

Medium

### Environment

* Website: https://www.saucedemo.com/
* Browser: Chromium
* User: `problem_user`

### Preconditions

* User is on the Sauce Demo login page.

### Steps to Reproduce

1. Open the Sauce Demo website.
2. Log in using:

   * Username: `problem_user`
   * Password: `secret_sauce`
3. Navigate to the Products page.
4. Observe the product images displayed for each item.

### Expected Result

Each product should display its correct image corresponding to its product name and description.

### Actual Result

Some product images are incorrect or duplicated, causing a mismatch between the product and its displayed image.

### Severity Justification

The issue does not prevent users from purchasing products but negatively impacts the user experience and may confuse customers.

---

## Bug ID: BUG-002

### Title

Application responds slowly for `performance_glitch_user`

### Severity

Medium

### Environment

* Website: https://www.saucedemo.com/
* Browser: Chromium
* User: `performance_glitch_user`

### Preconditions

* User is on the Sauce Demo login page.

### Steps to Reproduce

1. Open the Sauce Demo website.
2. Log in using:

   * Username: `performance_glitch_user`
   * Password: `secret_sauce`
3. Navigate through the application.
4. Add products to the cart.
5. Proceed through the checkout process.

### Expected Result

Pages and user interactions should respond within a reasonable time.

### Actual Result

The application experiences noticeable delays during login, page loading, product loading, and checkout, resulting in a poor user experience.

### Severity Justification

Although functionality is not broken, the slow response time significantly affects usability and overall application performance.
