import { getPayload, Payload } from 'payload'
import config from '@/payload.config'
import { describe, it, beforeAll, expect } from 'vitest'

/**
 * Seed data integration tests.
 *
 * These tests verify the seed data is correct after seeding the database.
 * They catch regressions for:
 * - Slug unique constraint: both tenants can have pages with the same slug
 * - Page publish status: all pages must have _status: 'published'
 * - Seed completeness: correct number of tenants, pages, users, forms, media
 */

let payload: Payload

describe('Seed Data', () => {
  beforeAll(async () => {
    const payloadConfig = await config
    payload = await getPayload({ config: payloadConfig })
  }, 30_000)

  describe('Tenants', () => {
    it('creates 2 YDG tenants', async () => {
      const tenants = await payload.find({
        collection: 'tenants',
        where: {
          slug: { in: ['ydg-1', 'ydg-2'] },
        },
      })

      expect(tenants.docs).toHaveLength(2)
      expect(tenants.docs.map((t) => t.slug).sort()).toEqual(['ydg-1', 'ydg-2'])
    })

    it('tenants have correct domains', async () => {
      const tenants = await payload.find({
        collection: 'tenants',
        where: {
          slug: { in: ['ydg-1', 'ydg-2'] },
        },
        sort: 'slug',
      })

      expect(tenants.docs[0].domain).toBe('ydg-1.localhost')
      expect(tenants.docs[1].domain).toBe('ydg-2.localhost')
    })

    it('tenants have allowPublicRead enabled', async () => {
      const tenants = await payload.find({
        collection: 'tenants',
        where: {
          slug: { in: ['ydg-1', 'ydg-2'] },
        },
      })

      for (const tenant of tenants.docs) {
        expect(tenant.allowPublicRead).toBe(true)
      }
    })
  })

  describe('Pages', () => {
    const expectedSlugs = ['home', 'services', 'how-it-works', 'reviews', 'about', 'faq', 'contact']

    it('creates 7 pages per tenant (14 total)', async () => {
      const pages = await payload.find({
        collection: 'pages',
        limit: 100,
      })

      expect(pages.docs.length).toBeGreaterThanOrEqual(14)
    })

    it('duplicate slugs across tenants work (both have "home", etc.)', async () => {
      for (const slug of expectedSlugs) {
        const pages = await payload.find({
          collection: 'pages',
          where: {
            slug: { equals: slug },
          },
        })

        expect(pages.docs.length).toBeGreaterThanOrEqual(2)
      }
    })

    it('all pages have _status: published', async () => {
      const pages = await payload.find({
        collection: 'pages',
        limit: 100,
      })

      for (const page of pages.docs) {
        expect(page._status).toBe('published')
      }
    })

    it('each tenant has all 7 expected page slugs', async () => {
      const tenants = await payload.find({
        collection: 'tenants',
        where: { slug: { in: ['ydg-1', 'ydg-2'] } },
      })

      for (const tenant of tenants.docs) {
        const pages = await payload.find({
          collection: 'pages',
          where: {
            tenant: { equals: tenant.id },
          },
          limit: 100,
        })

        const slugs = pages.docs.map((p) => p.slug).sort()
        expect(slugs).toEqual(expectedSlugs.sort())
      }
    })
  })

  describe('Users', () => {
    it('creates super admin user', async () => {
      const users = await payload.find({
        collection: 'users',
        where: {
          email: { equals: 'demo@payloadcms.com' },
        },
      })

      expect(users.docs).toHaveLength(1)
    })

    it('creates tenant-scoped users', async () => {
      const users = await payload.find({
        collection: 'users',
        where: {
          email: { in: ['ydg1@yourdeal.guru', 'ydg2@yourdeal.guru'] },
        },
      })

      expect(users.docs).toHaveLength(2)
    })
  })

  describe('Contact Form', () => {
    it('creates a contact form', async () => {
      const forms = await payload.find({
        collection: 'forms',
        where: {
          title: { equals: 'Contact Form' },
        },
      })

      expect(forms.docs).toHaveLength(1)
      expect(forms.docs[0].fields).toBeDefined()
      expect(forms.docs[0].fields!.length).toBeGreaterThanOrEqual(4)
    })
  })

  describe('Media', () => {
    it('creates Rick image media', async () => {
      const media = await payload.find({
        collection: 'media',
        where: {
          alt: { contains: 'Rick Davis' },
        },
      })

      expect(media.docs.length).toBeGreaterThanOrEqual(1)
    })
  })
})
