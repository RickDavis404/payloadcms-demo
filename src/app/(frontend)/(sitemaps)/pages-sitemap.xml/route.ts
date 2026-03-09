import { getServerSideSitemap } from 'next-sitemap'
import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'

const getPagesSitemap = unstable_cache(
  async () => {
    const payload = await getPayload({ config })
    const SITE_URL =
      process.env.NEXT_PUBLIC_SERVER_URL ||
      process.env.VERCEL_PROJECT_PRODUCTION_URL ||
      'https://example.com'

    const results = await payload.find({
      collection: 'pages',
      overrideAccess: true,
      draft: false,
      depth: 1,
      limit: 1000,
      pagination: false,
      where: {
        _status: {
          equals: 'published',
        },
      },
      select: {
        slug: true,
        updatedAt: true,
        tenant: true,
      },
    })

    const tenants = await payload.find({
      collection: 'tenants',
      limit: 1000,
      pagination: false,
      select: {
        slug: true,
      },
    })

    const dateFallback = new Date().toISOString()

    const defaultSitemap = tenants.docs.flatMap((tenant) => {
      const tenantSlug = tenant.slug
      return [
        {
          loc: `${SITE_URL}/${tenantSlug}/search`,
          lastmod: dateFallback,
        },
        {
          loc: `${SITE_URL}/${tenantSlug}/posts`,
          lastmod: dateFallback,
        },
      ]
    })

    const sitemap = results.docs
      ? results.docs
          .filter((page) => Boolean(page?.slug))
          .map((page) => {
            const tenantSlug =
              typeof page.tenant === 'object' && page.tenant !== null
                ? page.tenant.slug
                : undefined

            if (!tenantSlug) return null

            return {
              loc:
                page?.slug === 'home'
                  ? `${SITE_URL}/${tenantSlug}`
                  : `${SITE_URL}/${tenantSlug}/${page?.slug}`,
              lastmod: page.updatedAt || dateFallback,
            }
          })
          .filter((item): item is { loc: string; lastmod: string } => Boolean(item))
      : []

    return [...defaultSitemap, ...sitemap]
  },
  ['pages-sitemap'],
  {
    tags: ['pages-sitemap'],
  },
)

export async function GET() {
  const sitemap = await getPagesSitemap()

  return getServerSideSitemap(sitemap)
}
