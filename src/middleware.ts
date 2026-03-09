import { NextRequest, NextResponse } from 'next/server'

/**
 * Middleware for domain-based multi-tenant routing.
 *
 * When a request arrives on a tenant domain (e.g. gold.localhost:3000),
 * it rewrites the URL to the path-based tenant route (e.g. /gold/...).
 *
 * For *.localhost subdomains, the tenant slug is extracted directly.
 * For custom domains, it queries the REST API to resolve the tenant.
 */

const MAIN_HOSTNAME = 'localhost'

export async function middleware(request: NextRequest) {
  const hostname = request.headers.get('host')?.split(':')[0] || ''

  // If on the main domain, no rewrite needed — path-based routing handles it
  if (hostname === MAIN_HOSTNAME) {
    return NextResponse.next()
  }

  let tenantSlug: string | null = null

  // Fast path: extract subdomain from *.localhost (e.g. gold.localhost → gold)
  if (hostname.endsWith('.localhost')) {
    tenantSlug = hostname.replace('.localhost', '')
  } else {
    // Custom domain: look up tenant via REST API
    try {
      const port = request.nextUrl.port || '3000'
      const apiUrl = `http://localhost:${port}/api/tenants?where[domain][equals]=${encodeURIComponent(hostname)}&limit=1&depth=0&select[slug]=true`
      const res = await fetch(apiUrl, { next: { revalidate: 60 } })
      if (res.ok) {
        const data = await res.json()
        if (data.docs?.length > 0) {
          tenantSlug = data.docs[0].slug
        }
      }
    } catch {
      // API unavailable during startup — fall through
    }
  }

  if (tenantSlug) {
    const url = request.nextUrl.clone()
    url.pathname = `/${tenantSlug}${request.nextUrl.pathname}`
    const response = NextResponse.rewrite(url)
    // Signal to downstream code that this request was domain-routed
    // so link components can omit the tenant prefix from URLs
    response.headers.set('x-tenant-domain', '1')
    return response
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all paths except:
     * - _next (Next.js internals)
     * - admin (Payload admin panel)
     * - api (Payload REST API)
     * - static files (with extensions)
     */
    '/((?!_next|admin|api|next|favicon\\.ico).*)',
  ],
}
