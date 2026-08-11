import { test, expect } from '@playwright/test'

// Trello [Site] dDTMyJRS — « CGV : revoir, retirer partie 4 SEPA ». The former
// Article 4 (SEPA direct debit) is gone; Article 4 now covers pricing & payment
// and lists only Stripe + PayPal (Trello [Site] XKwav4T8 — maintain both).
test.describe('CGV — SEPA removed, Stripe + PayPal only', () => {
  test('no SEPA clause remains anywhere on the CGV page', async ({ page }) => {
    await page.goto('/cgv')
    await expect(page.getByText('SEPA')).toHaveCount(0)
  })

  test('Article 4 is « Prix et modalités de paiement » and lists Stripe + PayPal', async ({ page }) => {
    await page.goto('/cgv')
    await expect(page.getByText('Prix et modalités de paiement').first()).toBeVisible()
    await expect(page.getByText('Stripe').first()).toBeVisible()
    await expect(page.getByText('PayPal').first()).toBeVisible()
  })
})
