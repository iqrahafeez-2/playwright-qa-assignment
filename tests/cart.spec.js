const { test, expect } = require('@playwright/test');

test('Add two different products to cart', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    // Login
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    // Add first product
    await page.click('#add-to-cart-sauce-labs-backpack');

    // Add second product
    await page.click('#add-to-cart-sauce-labs-bike-light');

    // Verify cart badge count
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');

});

test('Remove one product from cart', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    // Login
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    // Add two items
    await page.click('#add-to-cart-sauce-labs-backpack');
    await page.click('#add-to-cart-sauce-labs-bike-light');

    // Remove one item
    await page.click('#remove-sauce-labs-backpack');

    // Verify only one item remains
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

});

test('Sort products by Price (low to high)', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    // Login
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    // Select sorting option
    await page.selectOption('.product_sort_container', 'lohi');

    // Get all displayed prices
    const prices = await page.locator('.inventory_item_price').allTextContents();

    // Convert "$9.99" -> 9.99
    const actualPrices = prices.map(price => parseFloat(price.replace('$', '')));

    // Create a correctly sorted copy
    const sortedPrices = [...actualPrices].sort((a, b) => a - b);

    // Verify displayed prices are sorted
    expect(actualPrices).toEqual(sortedPrices);

});