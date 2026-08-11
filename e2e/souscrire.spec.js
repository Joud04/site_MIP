import { test, expect } from '@playwright/test'

// Trello [Site] R91Dk6yc (free-text order number for practitioners) and
// Hshtp7o6 (SIRET for laboratoires / centres): the identifier field is
// conditional on the selected profile. Plus the wiring to POST /api/subscribe.
test.describe('subscription form', () => {
  test('practitioner plan shows the order-number field, not SIRET', async ({ page }) => {
    await page.goto('/souscrire?plan=1')
    await expect(page.getByLabel("N° d'enregistrement à l'ordre")).toBeVisible()
    await expect(page.getByLabel('N° SIRET')).toHaveCount(0)
  })

  test('laboratory plan shows the SIRET field, not the order number', async ({ page }) => {
    await page.goto('/souscrire?plan=3')
    await expect(page.getByLabel('N° SIRET')).toBeVisible()
    await expect(page.getByLabel("N° d'enregistrement à l'ordre")).toHaveCount(0)
  })

  test('a practitioner can submit and the payload posts to /api/subscribe', async ({ page }) => {
    await page.goto('/souscrire?plan=1')

    // Fields are addressed by their stable autocomplete tokens (the visible
    // labels overlap — « Nom » is a substring of « Prénom » / « Nom de la structure »).
    await page.locator('input[autocomplete="given-name"]').fill('Camille')
    await page.locator('input[autocomplete="family-name"]').fill('Roy')
    await page.locator('input[autocomplete="email"]').fill('camille@example.com')
    await page.locator('input[autocomplete="tel"]').fill('+33612345678')
    await page.locator('input[autocomplete="organization"]').fill('Cabinet des Lilas')
    await page.getByLabel("N° d'enregistrement à l'ordre").fill('RPPS 10101234567')
    await page.locator('input[autocomplete="street-address"]').fill('1 rue de la Paix')
    await page.locator('input[autocomplete="postal-code"]').fill('75002')
    await page.locator('input[autocomplete="address-level2"]').fill('Paris')

    await page.getByRole('checkbox').first().check()

    const [resp] = await Promise.all([
      page.waitForResponse(
        (r) => r.url().includes('/api/subscribe') && r.request().method() === 'POST',
      ),
      page.getByRole('button', { name: 'Valider et procéder au paiement' }).click(),
    ])
    expect(resp.status()).toBe(201)

    await expect(page.getByText('Demande enregistrée')).toBeVisible()
  })
})
