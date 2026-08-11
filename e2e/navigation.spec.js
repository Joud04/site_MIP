import { test, expect } from '@playwright/test'

// Trello [Site] JrYxyeH1 — the menu shows Événements + Contact and no longer
// links « L'équipe »; the /equipe URL now redirects to the home page.
test.describe('navigation & menu', () => {
  test('main nav exposes Événements and Contact', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('link', { name: 'Événements' }).first()).toBeVisible()
    await expect(page.getByRole('link', { name: 'Contact' }).first()).toBeVisible()
  })

  test('no « L\'équipe » link remains anywhere on the page', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('a[href="/equipe"]')).toHaveCount(0)
  })

  test('/equipe redirects to the home page', async ({ page }) => {
    await page.goto('/equipe')
    await expect(page).toHaveURL('http://localhost:5199/')
  })

  test('Contact link opens the contact page', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: 'Contact' }).first().click()
    await expect(page).toHaveURL(/\/contact$/)
    await expect(page.getByRole('button', { name: 'Envoyer le message' })).toBeVisible()
  })
})
