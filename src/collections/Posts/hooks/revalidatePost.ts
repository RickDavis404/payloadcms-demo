import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Post } from '../../../payload-types'
import type { Tenant } from '../../../payload-types'

const resolveTenantSlug = async (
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

export const revalidatePost: CollectionAfterChangeHook<Post> = async ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    const tenantSlug = await resolveTenantSlug(doc.tenant, payload)

    if (doc._status === 'published' && tenantSlug) {
      const path = `/${tenantSlug}/posts/${doc.slug}`

      payload.logger.info(`Revalidating post at path: ${path}`)

      revalidatePath(path)
      revalidateTag('posts-sitemap')
    }

    // If the post was previously published, we need to revalidate the old path
    if (previousDoc._status === 'published' && doc._status !== 'published' && tenantSlug) {
      const oldPath = `/${tenantSlug}/posts/${previousDoc.slug}`

      payload.logger.info(`Revalidating old post at path: ${oldPath}`)

      revalidatePath(oldPath)
      revalidateTag('posts-sitemap')
    }
  }
  return doc
}

export const revalidateDelete: CollectionAfterDeleteHook<Post> = async ({
  doc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    const tenantSlug = await resolveTenantSlug(doc?.tenant, payload)

    if (tenantSlug) {
      const path = `/${tenantSlug}/posts/${doc?.slug}`

      revalidatePath(path)
      revalidateTag('posts-sitemap')
    }
  }

  return doc
}
