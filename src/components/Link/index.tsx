'use client'
import { Button, type ButtonProps } from '@/components/ui/button'
import { cn } from '@/utilities/ui'
import Link from 'next/link'
import React from 'react'
import { useTenantBasePath } from '@/providers/Tenant'

import type { Page, Post } from '@/payload-types'

type CMSLinkType = {
  appearance?: 'inline' | ButtonProps['variant']
  children?: React.ReactNode
  className?: string
  label?: string | null
  newTab?: boolean | null
  reference?: {
    relationTo: 'pages' | 'posts'
    value: Page | Post | string | number
  } | null
  size?: ButtonProps['size'] | null
  tenantSlug?: string
  type?: 'custom' | 'reference' | null
  url?: string | null
}

export const CMSLink: React.FC<CMSLinkType> = (props) => {
  const {
    type,
    appearance = 'inline',
    children,
    className,
    label,
    newTab,
    reference,
    size: sizeFromProps,
    tenantSlug: tenantSlugProp,
    url,
  } = props

  const basePath = useTenantBasePath()
  const tenantPrefix = tenantSlugProp ? `/${tenantSlugProp}` : basePath

  let href: string | null | undefined
  if (type === 'reference' && typeof reference?.value === 'object' && reference.value.slug) {
    const collectionPrefix = reference?.relationTo !== 'pages' ? `/${reference?.relationTo}` : ''
    href = `${tenantPrefix}${collectionPrefix}/${reference.value.slug}`
  } else if (url) {
    // Prefix internal URLs (starting with /, not /admin) with tenant
    if (tenantPrefix && url.startsWith('/') && !url.startsWith('/admin')) {
      href = `${tenantPrefix}${url}`
    } else {
      href = url
    }
  }

  if (!href) return null

  const size = appearance === 'link' ? 'clear' : sizeFromProps
  const newTabProps = newTab ? { rel: 'noopener noreferrer', target: '_blank' } : {}

  /* Ensure we don't break any styles set by richText */
  if (appearance === 'inline') {
    return (
      <Link className={cn(className)} href={href || url || ''} {...newTabProps}>
        {label && label}
        {children && children}
      </Link>
    )
  }

  return (
    <Button asChild className={className} size={size} variant={appearance}>
      <Link className={cn(className)} href={href || url || ''} {...newTabProps}>
        {label && label}
        {children && children}
      </Link>
    </Button>
  )
}
