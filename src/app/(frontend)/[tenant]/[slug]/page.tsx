import type { Metadata } from 'next'

import { PayloadRedirects } from '@/components/PayloadRedirects'
import configPromise from '@payload-config'
import { getPayload, type RequiredDataFromCollectionSlug } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'
import { homeStatic } from '@/endpoints/seed/home-static'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { RenderHero } from '@/heros/RenderHero'
import { generateMeta } from '@/utilities/generateMeta'
import PageClient from './page.client'
import { LivePreviewListener } from '@/components/LivePreviewListener'

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const pages = await payload.find({
    collection: 'pages',
    draft: false,
    limit: 1000,
    overrideAccess: true,
    pagination: false,
    select: {
      slug: true,
      tenant: true,
    },
    where: {
      _status: { equals: 'published' },
    },
    depth: 1,
  })

  const params: { tenant: string; slug: string }[] = []
  for (const page of pages.docs) {
    if (page.slug === 'home') continue
    const tenantObj = typeof page.tenant === 'object' && page.tenant ? page.tenant : null
    const tenantSlug = tenantObj?.slug
    if (tenantSlug) {
      params.push({ tenant: tenantSlug, slug: page.slug! })
    }
  }

  return params
}

type Args = {
  params: Promise<{
    tenant: string
    slug?: string
  }>
}

export default async function Page({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = 'home', tenant: tenantSlug } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)
  const url = `/${tenantSlug}/${decodedSlug}`
  let page: RequiredDataFromCollectionSlug<'pages'> | null

  page = await queryPageBySlug({
    slug: decodedSlug,
    tenantSlug,
  })

  if (!page && slug === 'home') {
    page = homeStatic
  }

  if (!page) {
    return <PayloadRedirects url={url} />
  }

  const { hero, layout } = page

  return (
    <article className="pt-16 pb-24">
      <PageClient />
      <PayloadRedirects disableNotFound url={url} />

      {draft && <LivePreviewListener />}

      <RenderHero {...hero} />
      <RenderBlocks blocks={layout} />
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = 'home' } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)
  const page = await queryPageBySlug({
    slug: decodedSlug,
    tenantSlug: (await paramsPromise).tenant,
  })

  return generateMeta({ doc: page })
}

const queryPageBySlug = cache(
  async ({ slug, tenantSlug }: { slug: string; tenantSlug: string }) => {
    const { isEnabled: draft } = await draftMode()

    const payload = await getPayload({ config: configPromise })

    const result = await payload.find({
      collection: 'pages',
      draft,
      limit: 1,
      pagination: false,
      overrideAccess: true,
      where: {
        slug: {
          equals: slug,
        },
        'tenant.slug': {
          equals: tenantSlug,
        },
        ...(!draft ? { _status: { equals: 'published' } } : {}),
      },
    })

    return result.docs?.[0] || null
  },
)
