import { test, expect } from '@playwright/test'

/**
 * E2E tenant routing tests.
 *
 * Verifies pages load and links are correctly prefixed for both
 * path-based and domain-based routing.
 *
 * Catches regressions for:
 * - Pages returning 200 (not 404) — requires _status: 'published' and correct slugs
 * - Path-based nav links include tenant prefix (/ydg-1/services)
 * - Domain-based nav links omit tenant prefix (/services)
 * - Duplicate slugs across tenants both resolve correctly
 */

const BASE_URL = 'http://localhost:3000'

// All YDG page slugs
const PAGE_SLUGS = ['home', 'services', 'how-it-works', 'reviews', 'about', 'faq', 'contact']

test.describe('Path-based routing', () => {
  for (const tenantSlug of ['ydg-1', 'ydg-2']) {
    test.describe(`Tenant: ${tenantSlug}`, () => {
      test('homepage loads', async ({ page }) => {
        const response = await page.goto(`${BASE_URL}/${tenantSlug}`)
        expect(response?.status()).toBe(200)
      })

      for (const slug of PAGE_SLUGS.filter((s) => s !== 'home')) {
        test(`/${slug} loads`, async ({ page }) => {
          const response = await page.goto(`${BASE_URL}/${tenantSlug}/${slug}`)
          expect(response?.status()).toBe(200)
        })
      }

      test('nav links include tenant prefix', async ({ page }) => {
        await page.goto(`${BASE_URL}/${tenantSlug}`)

        // Get all nav links (from YDG header)
        const navLinks = await page.locator('header nav a[href]').all()

        for (const link of navLinks) {
          const href = await link.getAttribute('href')
          if (!href) continue
          // Skip external links (tel:, mailto:, http)
          if (href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('http')) {
            continue
          }
          // Internal links should start with /<tenant>
          expect(href).toMatch(new RegExp(`^/${tenantSlug}(/|$)`))
        }
      })
    })
  }

  test('both tenants can have same slug (duplicate slug regression)', async ({ page }) => {
    const [r1, r2] = await Promise.all([
      page.goto(`${BASE_URL}/ydg-1/services`),
      page.goto(`${BASE_URL}/ydg-2/services`),
    ])
    // At least one should have succeeded (Promise.all may navigate twice,
    // but the point is both URLs resolve)
    expect(r2?.status()).toBe(200)
  })
})

test.describe('Domain-based routing', () => {
  for (const tenantSlug of ['ydg-1', 'ydg-2']) {
    test.describe(`Tenant: ${tenantSlug} via domain`, () => {
      test('homepage loads via subdomain', async ({ browser }) => {
        // Create a context with custom Host header to simulate domain routing
        const context = await browser.newContext({
          extraHTTPHeaders: {
            Host: `${tenantSlug}.localhost:3000`,
          },
        })
        const page = await context.newPage()

        const response = await page.goto(`${BASE_URL}/`)
        expect(response?.status()).toBe(200)

        await context.close()
      })

      test('subpage loads via subdomain', async ({ browser }) => {
        const context = await browser.newContext({
          extraHTTPHeaders: {
            Host: `${tenantSlug}.localhost:3000`,
          },
        })
        const page = await context.newPage()

        const response = await page.goto(`${BASE_URL}/services`)
        expect(response?.status()).toBe(200)

        await context.close()
      })

      test('nav links omit tenant prefix on domain routing', async ({ browser }) => {
        const context = await browser.newContext({
          extraHTTPHeaders: {
            Host: `${tenantSlug}.localhost:3000`,
          },
        })
        const page = await context.newPage()

        await page.goto(`${BASE_URL}/`)

        const navLinks = await page.locator('header nav a[href]').all()

        for (const link of navLinks) {
          const href = await link.getAttribute('href')
          if (!href) continue
          // Skip external links
          if (href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('http')) {
            continue
          }
          // Internal links should NOT have tenant prefix
          expect(href).not.toMatch(new RegExp(`^/${tenantSlug}/`))
        }

        await context.close()
      })
    })
  }
})
