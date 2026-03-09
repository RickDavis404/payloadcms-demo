import type { Metadata } from 'next'

import { RelatedPosts } from '@/blocks/RelatedPosts/Component'
import { PayloadRedirects } from '@/components/PayloadRedirects'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'
import RichText from '@/components/RichText'

import type { Post } from '@/payload-types'

import { PostHero } from '@/heros/PostHero'
import { generateMeta } from '@/utilities/generateMeta'
import PageClient from './page.client'
import { LivePreviewListener } from '@/components/LivePreviewListener'

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const posts = await payload.find({
    collection: 'posts',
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
  for (const post of posts.docs) {
    const tenantObj = typeof post.tenant === 'object' && post.tenant ? post.tenant : null
    const tenantSlug = tenantObj?.slug
    if (tenantSlug && post.slug) {
      params.push({ tenant: tenantSlug, slug: post.slug })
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

export default async function Post({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = '', tenant: tenantSlug } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)
  const url = `/${tenantSlug}/posts/${decodedSlug}`
  const post = await queryPostBySlug({ slug: decodedSlug, tenantSlug })

  if (!post) return <PayloadRedirects url={url} />

  return (
    <article className="pt-16 pb-16">
      <PageClient />

      <PayloadRedirects disableNotFound url={url} />

      {draft && <LivePreviewListener />}

      <PostHero post={post} />

      <div className="flex flex-col items-center gap-4 pt-8">
        <div className="container">
          <RichText className="max-w-[48rem] mx-auto" data={post.content} enableGutter={false} />
          {post.relatedPosts && post.relatedPosts.length > 0 && (
            <RelatedPosts
              className="mt-12 max-w-[52rem] lg:grid lg:grid-cols-subgrid col-start-1 col-span-3 grid-rows-[2fr]"
              docs={post.relatedPosts.filter((post) => typeof post === 'object')}
            />
          )}
        </div>
      </div>
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = '', tenant: tenantSlug } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)
  const post = await queryPostBySlug({ slug: decodedSlug, tenantSlug })

  return generateMeta({ doc: post })
}

const queryPostBySlug = cache(
  async ({ slug, tenantSlug }: { slug: string; tenantSlug: string }) => {
    const { isEnabled: draft } = await draftMode()

    const payload = await getPayload({ config: configPromise })

    const result = await payload.find({
      collection: 'posts',
      draft,
      limit: 1,
      overrideAccess: true,
      pagination: false,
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
