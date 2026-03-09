import type { CollectionSlug, GlobalSlug, Payload } from 'payload'
import { seedYDG } from './ydg'

const collections: CollectionSlug[] = [
  'categories',
  'media',
  'pages',
  'posts',
  'forms',
  'form-submissions',
  'search',
  'tenants',
]

const globals: GlobalSlug[] = ['header', 'footer']

// Next.js revalidation errors are normal when seeding the database without a server running
// i.e. running `yarn seed` locally instead of using the admin UI within an active app
// The app is not running to revalidate the pages and so the API routes are not available
// These error messages can be ignored: `Error hitting revalidate route for...`
export const seed = async (payload: Payload): Promise<void> => {
  payload.logger.info('Seeding database...')

  // Clear collections, globals, and users
  payload.logger.info(`— Clearing collections and globals...`)

  await Promise.all(
    globals.map((global) =>
      payload.updateGlobal({
        slug: global,
        data: {
          navItems: [],
        },
        depth: 0,
        context: {
          disableRevalidate: true,
        },
      }),
    ),
  )

  await Promise.all(
    collections.map((collection) => payload.db.deleteMany({ collection, where: {} })),
  )

  await Promise.all(
    collections
      .filter((collection) => Boolean(payload.collections[collection]?.config?.versions))
      .map((collection) => payload.db.deleteVersions({ collection, where: {} })),
  )

  // Clear all users
  await payload.db.deleteMany({ collection: 'users', where: {} })

  // Drop any unique slug indexes left over from previous schema (slugField sets unique: true)
  // Multi-tenant needs duplicate slugs across tenants (e.g. both ydg-1 and ydg-2 have "home")
  try {
    const mongoose = (payload.db as any).connection
    if (mongoose) {
      for (const colName of ['pages', 'posts']) {
        try {
          const col = mongoose.collection(colName)
          const indexes = await col.indexes()
          for (const idx of indexes) {
            if (idx.key?.slug && idx.unique) {
              await col.dropIndex(idx.name)
              payload.logger.info(`— Dropped unique slug index "${idx.name}" on ${colName}`)
            }
          }
        } catch {
          // Collection may not exist yet
        }
      }
    }
  } catch {
    // Non-critical: if it fails, we'll see the unique constraint error
  }

  payload.logger.info(`— Seeding super admin user...`)

  await payload.create({
    collection: 'users',
    data: {
      name: 'Demo Author',
      email: 'demo@payloadcms.com',
      password: 'demo',
      roles: ['super-admin'],
    },
  })

  // Seed YDG tenants and pages
  await seedYDG(payload)

  payload.logger.info(`— Seeding globals...`)

  await Promise.all([
    payload.updateGlobal({
      slug: 'header',
      context: { disableRevalidate: true },
      data: {
        navItems: [
          {
            link: {
              type: 'custom',
              label: 'Posts',
              url: '/posts',
            },
          },
        ],
      },
    }),
    payload.updateGlobal({
      slug: 'footer',
      context: { disableRevalidate: true },
      data: {
        navItems: [
          {
            link: {
              type: 'custom',
              label: 'Admin',
              url: '/admin',
            },
          },
        ],
      },
    }),
  ])

  payload.logger.info('Seeded database successfully!')
}
