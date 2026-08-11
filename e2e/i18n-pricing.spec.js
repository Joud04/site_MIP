import { test, expect } from '@playwright/test'

// Trello [Site] 6HMOCBjN (geolocation → France = TTC), eyNWXuDv (HT/TTC pricing)
// and FANIwhqa (outside France → English). The context is pinned to France, so
// the UI must open in French with TTC selected; the visitor can switch both.
test.describe('i18n & VAT pricing', () => {
  test('France context opens in French with TTC pre-selected', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('link', { name: 'Événements' }).first()).toBeVisible()
    await expect(
      page.getByRole('button', { name: 'Toutes taxes comprises' }).first(),
    ).toHaveAttribute('aria-pressed', 'true')
  })

  test('switching to HT updates the toggle state', async ({ page }) => {
    await page.goto('/')
    const ht = page.getByRole('button', { name: 'Hors taxes' }).first()
    await ht.click()
    await expect(ht).toHaveAttribute('aria-pressed', 'true')
  })

  test('language switcher changes the UI to English', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Langue / Language' }).first().click()
    await page.getByRole('option', { name: /English/ }).click()
    await expect(page.getByRole('link', { name: 'Events' }).first()).toBeVisible()
  })
})
