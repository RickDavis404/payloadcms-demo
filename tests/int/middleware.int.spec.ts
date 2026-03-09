// @vitest-environment node
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { NextRequest } from 'next/server'

/**
 * Middleware unit tests.
 *
 * Tests the middleware function directly with mock NextRequest objects.
 * Catches regressions for:
 * - Domain routing: *.localhost subdomains are rewritten to path-based routes
 * - x-tenant-domain header: set on domain-based rewrites for downstream code
 * - Pass-through: localhost (no subdomain) passes through without rewrite
 */

// Mock fetch for custom domain lookups
const mockFetch = vi.fn()
vi.stubGlobal('fetch', mockFetch)

// Import middleware after mocking
const { middleware } = await import('@/middleware')

describe('Middleware', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('passes through for localhost (main domain)', async () => {
    const request = new NextRequest('http://localhost:3000/some-page', {
      headers: { host: 'localhost:3000' },
    })

    const response = await middleware(request)

    // NextResponse.next() does not rewrite the URL
    expect(response.headers.get('x-rewrite-url')).toBeNull()
    expect(response.headers.get('x-tenant-domain')).toBeNull()
  })

  it('rewrites *.localhost subdomain to path-based route', async () => {
    const request = new NextRequest('http://ydg-2.localhost:3000/contact', {
      headers: { host: 'ydg-2.localhost:3000' },
    })

    const response = await middleware(request)

    // The response should be a rewrite (check the x-middleware-rewrite header)
    const rewriteUrl = response.headers.get('x-middleware-rewrite')
    expect(rewriteUrl).toBeTruthy()
    expect(new URL(rewriteUrl!).pathname).toBe('/ydg-2/contact')
  })

  it('sets x-tenant-domain header on domain-based rewrite', async () => {
    const request = new NextRequest('http://ydg-1.localhost:3000/', {
      headers: { host: 'ydg-1.localhost:3000' },
    })

    const response = await middleware(request)

    expect(response.headers.get('x-tenant-domain')).toBe('1')
  })

  it('does NOT set x-tenant-domain for path-based routing (localhost)', async () => {
    const request = new NextRequest('http://localhost:3000/ydg-1', {
      headers: { host: 'localhost:3000' },
    })

    const response = await middleware(request)

    expect(response.headers.get('x-tenant-domain')).toBeNull()
  })

  it('extracts subdomain correctly for various *.localhost patterns', async () => {
    for (const slug of ['ydg-1', 'ydg-2', 'gold', 'test-tenant']) {
      const request = new NextRequest(`http://${slug}.localhost:3000/some-page`, {
        headers: { host: `${slug}.localhost:3000` },
      })

      const response = await middleware(request)
      const rewriteUrl = response.headers.get('x-middleware-rewrite')

      expect(rewriteUrl).toBeTruthy()
      expect(new URL(rewriteUrl!).pathname).toBe(`/${slug}/some-page`)
    }
  })

  it('rewrites root path correctly for domain routing', async () => {
    const request = new NextRequest('http://ydg-1.localhost:3000/', {
      headers: { host: 'ydg-1.localhost:3000' },
    })

    const response = await middleware(request)
    const rewriteUrl = response.headers.get('x-middleware-rewrite')

    expect(rewriteUrl).toBeTruthy()
    // Middleware rewrites / to /<slug>/ — URL may normalize trailing slash
    expect(new URL(rewriteUrl!).pathname).toMatch(/^\/ydg-1\/?$/)
  })

  it('looks up custom domains via API', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ docs: [{ slug: 'acme' }] }),
    })

    const request = new NextRequest('http://example.com:3000/page', {
      headers: { host: 'example.com:3000' },
    })

    const response = await middleware(request)
    const rewriteUrl = response.headers.get('x-middleware-rewrite')

    expect(rewriteUrl).toBeTruthy()
    expect(new URL(rewriteUrl!).pathname).toBe('/acme/page')
    expect(response.headers.get('x-tenant-domain')).toBe('1')
  })

  it('passes through for unknown custom domains (no API match)', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ docs: [] }),
    })

    const request = new NextRequest('http://unknown.com:3000/', {
      headers: { host: 'unknown.com:3000' },
    })

    const response = await middleware(request)

    expect(response.headers.get('x-middleware-rewrite')).toBeNull()
    expect(response.headers.get('x-tenant-domain')).toBeNull()
  })

  it('passes through when API fetch fails', async () => {
    mockFetch.mockRejectedValueOnce(new Error('API unavailable'))

    const request = new NextRequest('http://example.com:3000/', {
      headers: { host: 'example.com:3000' },
    })

    const response = await middleware(request)

    expect(response.headers.get('x-middleware-rewrite')).toBeNull()
    expect(response.headers.get('x-tenant-domain')).toBeNull()
  })
})
