import { Page } from '@playwright/test'

export const CREDENTIALS = {
  username: 'standard_user',
  password: 'secret_sauce'
}

export async function login(page: Page): Promise<void> {
  await page.goto('/')
  await page.locator('[data-test="username"]').fill(CREDENTIALS.username)
  await page.locator('[data-test="password"]').fill(CREDENTIALS.password)
  await page.locator('[data-test="login-button"]').click()
  await page.waitForURL('**/inventory.html')
}

export async function addItemToCart(page: Page): Promise<void> {
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click()
}