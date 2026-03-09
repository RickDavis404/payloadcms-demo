'use client'

import React from 'react'
import type { YDGBranding } from '@/config/tenant-branding'
import { useTenantBasePath } from '@/providers/Tenant'
import { MobileMenu } from './Component.client'

type Props = {
  branding: YDGBranding
}

export const YDGHeader: React.FC<Props> = ({ branding }) => {
  const basePath = useTenantBasePath()

  return (
    <header className="sticky top-0 z-50 bg-[var(--tenant-primary)] text-white shadow-lg">
      <div className="container">
        <div className="flex items-center justify-between py-3">
          {/* Logo */}
          <a href={basePath || '/'} className="flex flex-col">
            <span className="text-2xl font-bold text-[var(--tenant-accent)]">
              {branding.logoText}
            </span>
            <span className="text-xs opacity-80">{branding.tagline}</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {branding.navItems.map((item) => (
              <a
                key={item.href}
                href={item.href === '/' ? (basePath || '/') : `${basePath}${item.href}`}
                className="text-sm font-medium hover:text-[var(--tenant-accent)] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href={branding.ctaHref}
              className="ml-2 px-5 py-2 bg-[var(--tenant-accent)] text-white rounded font-bold text-sm hover:opacity-90 transition-opacity"
            >
              {branding.ctaLabel}
            </a>
          </nav>

          {/* Mobile Menu */}
          <MobileMenu branding={branding} />
        </div>
      </div>
    </header>
  )
}
