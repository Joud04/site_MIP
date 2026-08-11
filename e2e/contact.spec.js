import { test, expect } from '@playwright/test'

// Trello [Site] auvUJSpy (cabinet field + message counter) and the wiring to
// POST /api/contact. A valid submission must reach the API and confirm.
test.describe('contact form', () => {
  test('submits a valid message and posts to /api/contact', async ({ page }) => {
    await page.goto('/contact')

    await page.locator('input[name="name"]').fill('Camille Roy')
    await page.locator('input[name="practice"]').fill('Cabinet des Lilas')
    await page.locator('input[name="email"]').fill('camille@example.com')
    await page.locator('textarea[name="message"]').fill('Bonjour, je souhaite une démonstration.')

    // Accept the required privacy box (first checkbox in the consent block).
    await page.getByRole('checkbox').first().check()

    const [resp] = await Promise.all([
      page.waitForResponse(
        (r) => r.url().includes('/api/contact') && r.request().method() === 'POST',
      ),
      page.getByRole('button', { name: 'Envoyer le message' }).click(),
    ])
    expect(resp.status()).toBe(201)

    await expect(page.getByText('Message envoyé')).toBeVisible()
  })

  test('shows the live character counter for the message', async ({ page }) => {
    await page.goto('/contact')
    await page.locator('textarea[name="message"]').fill('Bonjour')
    await expect(page.getByText('/ 1000', { exact: false })).toBeVisible()
  })
})
