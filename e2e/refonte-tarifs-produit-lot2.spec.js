import { test, expect } from '@playwright/test'

/**
 * Trello « A faire » — lot 2 du 18/08 : cartes [Tarifs], [Landing] et [Produit].
 * Ne couvre que les cartes réellement implémentées dans le repo vitrine
 * (26, 28, 30 + structure avis 27). Les cartes 23/24/25/29 restent en attente.
 */

test.describe('Landing — lot 2', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('[26] Chirurgiens-dentistes : puce « Conformité Décret 2015 » retirée', async ({ page }) => {
    await expect(page.getByText('Conformité Décret 2015-1171 garantie')).toHaveCount(0)
    // Les autres puces de la carte restent présentes.
    await expect(page.getByText('Relié à votre logiciel de gestion patient du cabinet')).toBeVisible()
    await expect(page.getByText('Partage sécurisé par QR code')).toBeVisible()
  })

  test('[28] Bas de landing : « sans carte bancaire » + décret/MDR/adresse retirés', async ({ page }) => {
    const cta = page.locator('#cta')
    // 1) « Sans carte bancaire » retiré de la ligne de réassurance.
    await expect(cta.getByText('carte bancaire', { exact: false })).toHaveCount(0)
    // 2) Décret, MDR et adresse retirés du pied de la landing (bloc #cta).
    await expect(cta.getByText('Décret 2015-1171', { exact: false })).toHaveCount(0)
    await expect(cta.getByText('Règlement MDR', { exact: false })).toHaveCount(0)
    await expect(page.getByText('83 Bd Exelmans', { exact: false })).toHaveCount(0)
    // La garantie d'hébergement France reste.
    await expect(cta.getByText('Hébergé en France', { exact: false })).toBeVisible()
  })

  test('[27] Avis : témoignages fictifs retirés, emplacement Google balisé', async ({ page }) => {
    await expect(page.getByText('Emplacement réservé à nos avis Google')).toBeVisible()
    await expect(page.getByText('Dr. Laurent', { exact: false })).toHaveCount(0)
    await expect(page.getByText('Dr. Mercier', { exact: false })).toHaveCount(0)
    await expect(page.getByText('Dr. Benali', { exact: false })).toHaveCount(0)
  })
})

test.describe('Produit — lot 2 (fiche /offres/praticien)', () => {
  test('[30] Vos enjeux : nouveau texte + dernière puce partage acte/labo', async ({ page }) => {
    await page.goto('/offres/praticien')
    await expect(
      page.getByText('Remettre à chaque patient un passeport implantaire conforme, sans que vous ou votre équipe y passiez du temps.'),
    ).toBeVisible()
    await expect(page.getByText('sans y passer vos soirées', { exact: false })).toHaveCount(0)
    await expect(
      page.getByText('Partage sécurisé d’un dossier ou d’un acte avec un confrère ou votre laboratoire de prothèse.'),
    ).toBeVisible()
  })
})
