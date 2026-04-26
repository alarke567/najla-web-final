import { test, expect } from '@playwright/test'

const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? 'http://127.0.0.1:4173'

test.describe('Najla Flowers site smoke test', () => {
  test('renders redesign, language toggle, and inquiry links without runtime failures', async ({ page }) => {
    test.setTimeout(45_000)
    const consoleErrors: string[] = []
    const pageErrors: string[] = []

    page.on('console', (message) => {
      if (message.type() === 'error') consoleErrors.push(message.text())
    })
    page.on('pageerror', (error) => pageErrors.push(error.message))

    await page.goto(baseURL, { waitUntil: 'networkidle', timeout: 30_000 })

    // ── Title & H1 ─────────────────────────────────────────────
    await expect(page).toHaveTitle(/Najla Flowers|نجلا للورود/i)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

    // ── Nav pill present ───────────────────────────────────────
    await expect(page.locator('.floating-nav')).toBeVisible()

    // ── At least one WhatsApp link ─────────────────────────────
    await expect(page.locator('a[href*="wa.me"]').first()).toHaveAttribute('href', /wa\.me/)

    // ── Hero video background ──────────────────────────────────
    await expect(page.locator('.hero-video-wrap')).toBeAttached()

    // ── Services section has 4 service cards ──────────────────
    await page.evaluate(() => {
      document.getElementById('services')?.scrollIntoView({ behavior: 'auto', block: 'start' })
    })
    await expect(page.locator('#services')).toBeVisible()
    await expect(page.locator('.service-card')).toHaveCount(4)

    // ── About section ─────────────────────────────────────────
    await page.evaluate(() => {
      document.getElementById('about')?.scrollIntoView({ behavior: 'auto', block: 'start' })
    })
    await expect(page.locator('#about')).toBeVisible()
    await expect(page.locator('.about-h2')).toBeVisible()

    // ── Portfolio section ──────────────────────────────────────
    await page.evaluate(() => {
      document.getElementById('work')?.scrollIntoView({ behavior: 'auto', block: 'start' })
    })
    await expect(page.locator('#work')).toBeVisible()
    await expect(page.locator('.portfolio-item')).toHaveCount(6)

    // ── Contact section with WhatsApp CTA ─────────────────────
    await page.evaluate(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'auto', block: 'start' })
    })
    await expect(page.locator('#contact')).toBeVisible()
    await expect(page.locator('#contact a[href*="wa.me"]')).toBeVisible()

    // ── Tel fallback present ───────────────────────────────────
    await expect(page.locator('a[href^="tel:"]').first()).toBeVisible()

    // ── Language toggle → Arabic ───────────────────────────────
    await page.locator('.lang-toggle').click()
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

    // ── Footer ─────────────────────────────────────────────────
    await page.evaluate(() => {
      document.querySelector('.site-footer')?.scrollIntoView({ behavior: 'auto', block: 'start' })
    })
    await expect(page.locator('.site-footer')).toBeVisible()

    // ── No runtime errors ──────────────────────────────────────
    expect(consoleErrors).toEqual([])
    expect(pageErrors).toEqual([])
  })
})
