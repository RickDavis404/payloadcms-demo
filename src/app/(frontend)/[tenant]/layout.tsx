import { notFound } from 'next/navigation'
import React from 'react'
import { getPayload } from 'payload'
import { headers } from 'next/headers'
import configPromise from '@payload-config'

import { Header } from '@/Header/Component'
import { Footer } from '@/Footer/Component'
import { TenantProvider } from '@/providers/Tenant'
import { getYDGBranding } from '@/config/tenant-branding'
import { YDGHeader } from '@/components/YDGHeader'
import { YDGFooter } from '@/components/YDGFooter'

type Args = {
  children: React.ReactNode
  params: Promise<{
    tenant: string
  }>
}

export default async function TenantLayout({ children, params: paramsPromise }: Args) {
  const { tenant: tenantSlug } = await paramsPromise

  const payload = await getPayload({ config: configPromise })
  const tenants = await payload.find({
    collection: 'tenants',
    where: {
      slug: { equals: tenantSlug },
    },
    limit: 1,
  })

  if (!tenants.docs.length) {
    notFound()
  }

  // Detect domain-based routing (middleware sets this header)
  const headersList = await headers()
  const isDomainRouting = headersList.get('x-tenant-domain') === '1'
  const basePath = isDomainRouting ? '' : `/${tenantSlug}`

  const ydgBranding = getYDGBranding(tenantSlug)

  if (ydgBranding) {
    return (
      <TenantProvider tenantSlug={tenantSlug} basePath={basePath}>
        <div data-tenant={tenantSlug} className="flex flex-col min-h-screen font-[var(--font-open-sans,inherit)]">
          <YDGHeader branding={ydgBranding} />
          <main className="flex-1">{children}</main>
          <YDGFooter branding={ydgBranding} />
        </div>
      </TenantProvider>
    )
  }

  return (
    <TenantProvider tenantSlug={tenantSlug} basePath={basePath}>
      <Header />
      {children}
      <Footer tenantSlug={tenantSlug} />
    </TenantProvider>
  )
}
