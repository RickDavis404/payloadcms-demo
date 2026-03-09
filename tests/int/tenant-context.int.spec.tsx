import React from 'react'
import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import { TenantProvider, useTenant, useTenantBasePath } from '@/providers/Tenant'

/**
 * TenantProvider and hook tests.
 *
 * Catches regressions for:
 * - useTenant() returns the correct slug
 * - useTenantBasePath() returns '/ydg-2' for path-based routing
 * - useTenantBasePath() returns '' for domain-based routing
 * - Default context returns empty strings when no provider is present
 */

// Helper component that displays hook values
function TenantDisplay() {
  const slug = useTenant()
  const basePath = useTenantBasePath()

  return (
    <div>
      <span data-testid="slug">{slug}</span>
      <span data-testid="basePath">{basePath}</span>
    </div>
  )
}

describe('TenantProvider', () => {
  afterEach(() => {
    cleanup()
  })

  it('useTenant() returns the tenant slug', () => {
    render(
      <TenantProvider tenantSlug="ydg-2" basePath="/ydg-2">
        <TenantDisplay />
      </TenantProvider>,
    )

    expect(screen.getByTestId('slug').textContent).toBe('ydg-2')
  })

  it('useTenantBasePath() returns path prefix for path-based routing', () => {
    render(
      <TenantProvider tenantSlug="ydg-2" basePath="/ydg-2">
        <TenantDisplay />
      </TenantProvider>,
    )

    expect(screen.getByTestId('basePath').textContent).toBe('/ydg-2')
  })

  it('useTenantBasePath() returns empty string for domain-based routing', () => {
    render(
      <TenantProvider tenantSlug="ydg-2" basePath="">
        <TenantDisplay />
      </TenantProvider>,
    )

    expect(screen.getByTestId('basePath').textContent).toBe('')
  })

  it('default context returns empty strings when no provider', () => {
    render(<TenantDisplay />)

    expect(screen.getByTestId('slug').textContent).toBe('')
    expect(screen.getByTestId('basePath').textContent).toBe('')
  })

  it('supports ydg-1 tenant', () => {
    render(
      <TenantProvider tenantSlug="ydg-1" basePath="/ydg-1">
        <TenantDisplay />
      </TenantProvider>,
    )

    expect(screen.getByTestId('slug').textContent).toBe('ydg-1')
    expect(screen.getByTestId('basePath').textContent).toBe('/ydg-1')
  })
})
