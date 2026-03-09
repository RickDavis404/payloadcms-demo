'use client'

import React, { useState } from 'react'
import type { YDGBranding } from '@/config/tenant-branding'
import { useTenantBasePath } from '@/providers/Tenant'

type Props = {
  branding: YDGBranding
}

export const MobileMenu: React.FC<Props> = ({ branding }) => {
  const [open, setOpen] = useState(false)
  const basePath = useTenantBasePath()

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setOpen(!open)}
        className="p-2 text-white"
        aria-label="Toggle menu"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          {open ? (
            <path d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path d="M3 12h18M3 6h18M3 18h18" />
          )}
        </svg>
      </button>

      {open && (
        <div className="absolute top-full left-0 right-0 bg-[var(--tenant-primary)] border-t border-white/10 shadow-lg">
          <nav className="container py-4 flex flex-col gap-3">
            {branding.navItems.map((item) => (
              <a
                key={item.href}
                href={item.href === '/' ? (basePath || '/') : `${basePath}${item.href}`}
                className="py-2 text-sm font-medium hover:text-[var(--tenant-accent)] transition-colors"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={branding.ctaHref}
              className="mt-2 px-5 py-2 bg-[var(--tenant-accent)] text-white rounded font-bold text-sm text-center hover:opacity-90 transition-opacity"
            >
              {branding.ctaLabel}
            </a>
          </nav>
        </div>
      )}
    </div>
  )
}
