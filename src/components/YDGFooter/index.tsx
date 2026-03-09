'use client'

import React from 'react'
import type { YDGBranding } from '@/config/tenant-branding'
import { useTenantBasePath } from '@/providers/Tenant'

type Props = {
  branding: YDGBranding
}

export const YDGFooter: React.FC<Props> = ({ branding }) => {
  const basePath = useTenantBasePath()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[var(--tenant-primary)] text-white mt-auto">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-[var(--tenant-accent)] mb-4">Contact</h3>
            <div className="space-y-2 text-sm opacity-90">
              <p>
                <a href={`tel:${branding.phone.replace(/[^+\d]/g, '')}`} className="hover:text-[var(--tenant-accent)]">
                  {branding.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${branding.email}`} className="hover:text-[var(--tenant-accent)]">
                  {branding.email}
                </a>
              </p>
              <p>{branding.hours}</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-[var(--tenant-accent)] mb-4">Quick Links</h3>
            <nav className="space-y-2 text-sm opacity-90">
              {branding.navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href === '/' ? (basePath || '/') : `${basePath}${item.href}`}
                  className="block hover:text-[var(--tenant-accent)] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* About */}
          <div>
            <h3 className="text-lg font-bold text-[var(--tenant-accent)] mb-4">About</h3>
            <p className="text-sm opacity-90 leading-relaxed">{branding.footerAbout}</p>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="border-t border-white/10">
        <div className="container py-4">
          <p className="text-center text-xs opacity-70">
            &copy; {year} {branding.logoText}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
