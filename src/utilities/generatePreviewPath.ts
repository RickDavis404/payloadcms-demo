import { PayloadRequest, CollectionSlug } from 'payload'

import type { Tenant } from '../payload-types'

const collectionPrefixMap: Partial<Record<CollectionSlug, string>> = {
  posts: '/posts',
  pages: '',
}

type Props = {
  collection: keyof typeof collectionPrefixMap
  slug: string
  req: PayloadRequest
  tenant?: string | Tenant | null
}

export const generatePreviewPath = async ({ collection, slug, req, tenant }: Props) => {
  // Allow empty strings, e.g. for the homepage
  if (slug === undefined || slug === null) {
    return null
  }

  // Resolve tenant slug
  let tenantSlug: string | null = null
  if (tenant) {
    if (typeof tenant === 'object' && tenant.slug) {
      tenantSlug = tenant.slug
    } else if (typeof tenant === 'string') {
      const tenantDoc = await req.payload.findByID({
        collection: 'tenants',
        id: tenant,
        depth: 0,
      })
      tenantSlug = tenantDoc?.slug || null
    }
  }

  // Encode to support slugs with special characters
  const encodedSlug = encodeURIComponent(slug)

  const tenantPrefix = tenantSlug ? `/${encodeURIComponent(tenantSlug)}` : ''
  const collectionPrefix = collectionPrefixMap[collection] || ''

  const encodedParams = new URLSearchParams({
    slug: encodedSlug,
    collection,
    path: `${tenantPrefix}${collectionPrefix}/${encodedSlug}`,
    previewSecret: process.env.PREVIEW_SECRET || '',
  })

  const url = `/next/preview?${encodedParams.toString()}`

  return url
}
