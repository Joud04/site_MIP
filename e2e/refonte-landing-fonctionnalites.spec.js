import { test, expect } from '@playwright/test'

/**
 * Trello « A faire » — refonte Landing + Page Fonctionnalités.
 * Couvre les cartes [Landing], [Landing/Fonctionnalités] et [Page Fonctionnalités].
 */

test.describe('Landing — refonte', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('Section Problème : constat reformulé (dizaines d’heures + 90 %)', async ({ page }) => {
    await expect(page.getByText("des dizaines d'heures")).toBeVisible()
    await expect(page.getByText(/90\s?% des patients ne connaissent pas la marque/)).toBeVisible()
  })

  test('Compatibilités : Oralys ajouté, Veasy & Julie Solutions retirés', async ({ page }) => {
    await expect(page.getByText('Oralys')).toBeVisible()
    await expect(page.getByText('Veasy')).toHaveCount(0)
    await expect(page.getByText('Julie Solutions')).toHaveCount(0)
  })

  test('Chirurgiens-dentistes : puces ajoutées (passeport numérique + logiciel cabinet)', async ({ page }) => {
    await expect(page.getByText('Passeport implantaire numérique')).toBeVisible()
    await expect(page.getByText('Relié à votre logiciel de gestion patient du cabinet')).toBeVisible()
  })

  test('Laboratoires : puce API labo retirée', async ({ page }) => {
    await expect(page.getByText('Connexion API à votre logiciel de labo')).toHaveCount(0)
  })

  test('Tuiles : Gestion du stock remplace Rapports, API sans noms de logiciels', async ({ page }) => {
    await expect(page.getByText('Gestion du stock')).toBeVisible()
    await expect(page.getByText('Rapports & analyses')).toHaveCount(0)
    await expect(page.getByText('API ouverte connectant MIP à vos logiciels de gestion.', { exact: false })).toBeVisible()
  })

  test('2 nouvelles tuiles présentes', async ({ page }) => {
    await expect(page.getByText('Passeport implantaire automatiquement généré')).toBeVisible()
    await expect(page.getByText('Intégration facilitée des travaux de prothèse')).toBeVisible()
  })

  test('Badge « Chronophage » harmonisé avec le constat (dizaines d’heures)', async ({ page }) => {
    await expect(page.getByText('Des dizaines d’heures perdues')).toBeVisible()
    await expect(page.getByText('~4h', { exact: false })).toHaveCount(0)
  })
})

test.describe('Page Fonctionnalités — refonte', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/fonctionnalites')
  })

  test('Bannière verte : les chips (ovale) sont retirées', async ({ page }) => {
    await expect(page.locator('.da-chip')).toHaveCount(0)
  })

  test('Réordonnancement + numérotation 01→05, bloc final Rapports dénuméroté', async ({ page }) => {
    await expect(page.locator('#scan').getByText('Fonctionnalité 01')).toBeVisible()
    await expect(page.locator('#acces').getByText('Fonctionnalité 02')).toBeVisible()
    await expect(page.locator('#stock').getByText('Fonctionnalité 03')).toBeVisible()
    await expect(page.locator('#materio').getByText('Fonctionnalité 04')).toBeVisible()
    await expect(page.locator('#integration').getByText('Fonctionnalité 05')).toBeVisible()
    // La numérotation s'arrête à 05 : le bloc final Rapports n'a plus de numéro.
    await expect(page.locator('#rapports').getByText(/Fonctionnalité 0?6/)).toHaveCount(0)
    await expect(page.getByText('Fonctionnalité 06')).toHaveCount(0)
  })

  test('Ex-F03 Matériovigilance : retraits appliqués + témoignage supprimé', async ({ page }) => {
    const m = page.locator('#materio')
    await expect(m.getByText('Liste des patients affectés exportable en 1 clic')).toHaveCount(0)
    await expect(m.getByText('Traçabilité incontestable', { exact: false })).toHaveCount(0)
    await expect(m.getByText('Conformité aux exigences du règlement MDR', { exact: false })).toHaveCount(0)
    await expect(page.getByText('Dr. Benali', { exact: false })).toHaveCount(0)
  })

  test('Ex-F06 Interconnexion : API sans noms + contact partenaire', async ({ page }) => {
    await expect(page.getByText('WeClever')).toHaveCount(0)
    await expect(page.getByText('Veasy')).toHaveCount(0)
    await expect(page.getByText('Contactez-nous pour savoir si votre logiciel est partenaire')).toBeVisible()
  })

  test('Boutons « Souscrire » retirés des blocs Double accès (02) et Rapports (final)', async ({ page }) => {
    await expect(page.locator('#acces').getByRole('link', { name: /Souscrire/ })).toHaveCount(0)
    await expect(page.locator('#rapports').getByRole('link', { name: /Souscrire/ })).toHaveCount(0)
  })

  test('Bloc « Prêt à démarrer » épuré : « sans carte bancaire » retiré', async ({ page }) => {
    await expect(page.getByText('Sans carte bancaire', { exact: false })).toHaveCount(0)
  })

  test('F01 : puce PDF enrichie (traçabilité papier)', async ({ page }) => {
    await expect(
      page.locator('#scan').getByText('Ajout de PDF (compte-rendu, radio, certificat, traçabilité papier)', { exact: false }),
    ).toBeVisible()
  })
})
