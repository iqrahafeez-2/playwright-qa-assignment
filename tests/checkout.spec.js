const { test, expect } = require('@playwright/test');

test('Complete full checkout flow', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    // Login
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    // Add a product
    await page.click('#add-to-cart-sauce-labs-backpack');

    // Open cart
    await page.click('.shopping_cart_link');

    // Checkout
    await page.click('#checkout');

    // Fill customer information
    await page.fill('#first-name', 'Iqra');
    await page.fill('#last-name', 'Hafeez');
    await page.fill('#postal-code', '44000');

    await page.click('#continue');

    // Finish order
    await page.click('#finish');

    // Verify confirmation
    await expect(page.locator('.complete-header'))
        .toHaveText('Thank you for your order!');

});

test('Checkout with empty required fields', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    // Login
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    // Add a product
    await page.click('#add-to-cart-sauce-labs-backpack');

    // Open cart
    await page.click('.shopping_cart_link');

    // Checkout
    await page.click('#checkout');

    // Leave all fields empty
    await page.click('#continue');

    // Verify validation message
    await expect(page.locator('[data-test="error"]'))
        .toHaveText('Error: First Name is required');

});