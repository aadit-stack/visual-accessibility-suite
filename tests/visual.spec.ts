import { test, expect } from '@playwright/test'
import { login, addItemToCart } from '../utils/test-helper'

test.describe('Visual Regression Tests', () => {

  test('login page should match baseline', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    await expect(page).toHaveScreenshot('login-page.png', {
      fullPage: true
    })
  })

  test('login page with error should match baseline', async ({ page }) => {
    await page.goto('/')
    await page.locator('[data-test="username"]').fill('wrong_user')
    await page.locator('[data-test="password"]').fill('wrong_pass')
    await page.locator('[data-test="login-button"]').click()
    await expect(
      page.locator('[data-test="error-button"]')
    ).toBeVisible()
    await expect(page).toHaveScreenshot('login-error.png', {
      fullPage: true
    })
  })

  test('products page should match baseline', async ({ page }) => {
    await login(page)
    await page.waitForLoadState('networkidle')
    await expect(page).toHaveScreenshot('products-page.png', {
      fullPage: true
    })
  })

  test('products page sorted Z to A should match baseline', async ({ page }) => {
    await login(page)
    await page.locator('[data-test="product-sort-container"]').selectOption('za')
    await page.waitForLoadState('networkidle')
    await expect(page).toHaveScreenshot('products-sorted-za.png', {
      fullPage: true
    })
  })

  test('cart page with item should match baseline', async ({ page }) => {
    await login(page)
    await addItemToCart(page)
    await page.locator('[data-test="shopping-cart-link"]').click()
    await page.waitForLoadState('networkidle')
    await expect(page).toHaveScreenshot('cart-with-item.png', {
      fullPage: true
    })
  })

  test('cart page empty should match baseline', async ({ page }) => {
    await login(page)
    await page.locator('[data-test="shopping-cart-link"]').click()
    await page.waitForLoadState('networkidle')
    await expect(page).toHaveScreenshot('cart-empty.png', {
      fullPage: true
    })
  })

  test('checkout step one should match baseline', async ({ page }) => {
    await login(page)
    await addItemToCart(page)
    await page.locator('[data-test="shopping-cart-link"]').click()
    await page.locator('[data-test="checkout"]').click()
    await page.waitForLoadState('networkidle')
    await expect(page).toHaveScreenshot('checkout-step-one.png', {
      fullPage: true
    })
  })

  test('checkout step two should match baseline', async ({ page }) => {
    await login(page)
    await addItemToCart(page)
    await page.locator('[data-test="shopping-cart-link"]').click()
    await page.locator('[data-test="checkout"]').click()
    await page.locator('[data-test="firstName"]').fill('Aadit')
    await page.locator('[data-test="lastName"]').fill('Mishra')
    await page.locator('[data-test="postalCode"]').fill('110001')
    await page.locator('[data-test="continue"]').click()
    await page.waitForLoadState('networkidle')
    await expect(page).toHaveScreenshot('checkout-step-two.png', {
      fullPage: true
    })
  })

  test('order confirmation page should match baseline', async ({ page }) => {
    await login(page)
    await addItemToCart(page)
    await page.locator('[data-test="shopping-cart-link"]').click()
    await page.locator('[data-test="checkout"]').click()
    await page.locator('[data-test="firstName"]').fill('Aadit')
    await page.locator('[data-test="lastName"]').fill('Mishra')
    await page.locator('[data-test="postalCode"]').fill('110001')
    await page.locator('[data-test="continue"]').click()
    await page.locator('[data-test="finish"]').click()
    await page.waitForLoadState('networkidle')
    await expect(page).toHaveScreenshot('order-confirmation.png', {
      fullPage: true
    })
  })

})
