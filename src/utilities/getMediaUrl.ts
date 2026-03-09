/**
 * Processes media resource URL to ensure proper formatting.
 * Local paths (starting with `/`) are kept relative to avoid hydration mismatches
 * when the site is accessed via different hostnames (e.g. domain-based multi-tenant routing).
 * @param url The original URL from the resource
 * @param cacheTag Optional cache tag to append to the URL
 * @returns Properly formatted URL with cache tag if provided
 */
export const getMediaUrl = (url: string | null | undefined, cacheTag?: string | null): string => {
  if (!url) return ''

  if (cacheTag && cacheTag !== '') {
    cacheTag = encodeURIComponent(cacheTag)
  }

  // Absolute URLs (external CDN, etc.) — return as-is with optional cache tag
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return cacheTag ? `${url}?${cacheTag}` : url
  }

  // Local paths — keep relative so server and client render identical URLs
  return cacheTag ? `${url}?${cacheTag}` : url
}
