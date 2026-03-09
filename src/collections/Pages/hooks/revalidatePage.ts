import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Page } from '../../../payload-types'
import type { Tenant } from '../../../payload-types'

const resolvetenantSlug = async (
  tenant: string | Tenant | undefined | null,
  payload: any,
): Promise<string | null> => {
  if (!tenant) return null
  if (typeof tenant === 'object' && tenant.slug) return tenant.slug
  if (typeof tenant === 'string') {
    const tenantDoc = await payload.findByID({
      collection: 'tenants',
      id: tenant,
      depth: 0,
    })
    return tenantDoc?.slug || null
  }
  return null
}

export const revalidatePage: CollectionAfterChangeHook<Page> = async ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    const tenantSlug = await resolvetenantSlug(doc.tenant, payload)

    if (doc._status === 'published' && tenantSlug) {
      const path = doc.slug === 'home' ? `/${tenantSlug}` : `/${tenantSlug}/${doc.slug}`

      payload.logger.info(`Revalidating page at path: ${path}`)

      revalidatePath(path)
      revalidateTag('pages-sitemap')
    }

    // If the page was previously published, we need to revalidate the old path
    if (previousDoc?._status === 'published' && doc._status !== 'published' && tenantSlug) {
      const oldPath =
        previousDoc.slug === 'home' ? `/${tenantSlug}` : `/${tenantSlug}/${previousDoc.slug}`

      payload.logger.info(`Revalidating old page at path: ${oldPath}`)

      revalidatePath(oldPath)
      revalidateTag('pages-sitemap')
    }
  }
  return doc
}

export const revalidateDelete: CollectionAfterDeleteHook<Page> = async ({
  doc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    const tenantSlug = await resolvetenantSlug(doc?.tenant, payload)

    if (tenantSlug) {
      const path = doc?.slug === 'home' ? `/${tenantSlug}` : `/${tenantSlug}/${doc?.slug}`
      revalidatePath(path)
      revalidateTag('pages-sitemap')
    }
  }

  return doc
}
