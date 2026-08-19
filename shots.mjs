import { chromium } from '@playwright/test'

// Console-error smoke check for the refonte scope. Assumes a server is already
// running on BASE (vite preview / dev). Checks landing, fonctionnalités and the
// praticien product sheet at desktop + mobile viewports.
const BASE = process.env.BASE || 'http://localhost:4173'
const ROUTES = ['/', '/fonctionnalites', '/offres/praticien']
const VIEWPORTS = [
  { name: 'desktop', width: 1280, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
]

const browser = await chromium.launch()
let errors = 0
for (const vp of VIEWPORTS) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, locale: 'fr-FR' })
  for (const route of ROUTES) {
    const page = await ctx.newPage()
    const msgs = []
    page.on('console', (m) => m.type() === 'error' && msgs.push(m.text()))
    page.on('pageerror', (e) => msgs.push(String(e)))
    await page.goto(BASE + route, { waitUntil: 'networkidle' })
    await page.waitForTimeout(400)
    const tag = `${route} [${vp.name}]`
    if (msgs.length) {
      errors += msgs.length
      console.log(`✗ ${tag} — ${msgs.length} error(s):`)
      msgs.forEach((m) => console.log('   ' + m))
    } else {
      console.log(`✓ ${tag} — 0 console error`)
    }
    await page.close()
  }
  await ctx.close()
}
await browser.close()
console.log(errors === 0 ? '\nALL CLEAN' : `\n${errors} CONSOLE ERROR(S)`)
process.exit(errors === 0 ? 0 : 1)
