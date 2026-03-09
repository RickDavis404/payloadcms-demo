'use client'
import React, { createContext, useContext } from 'react'

type TenantContextValue = {
  slug: string
  basePath: string
}

const TenantContext = createContext<TenantContextValue>({ slug: '', basePath: '' })

export const TenantProvider: React.FC<{
  tenantSlug: string
  basePath: string
  children: React.ReactNode
}> = ({ tenantSlug, basePath, children }) => {
  return (
    <TenantContext.Provider value={{ slug: tenantSlug, basePath }}>
      {children}
    </TenantContext.Provider>
  )
}

export const useTenant = () => useContext(TenantContext).slug
export const useTenantBasePath = () => useContext(TenantContext).basePath
