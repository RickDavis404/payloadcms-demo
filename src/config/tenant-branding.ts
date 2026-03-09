export type YDGBranding = {
  logoText: string
  tagline: string
  phone: string
  email: string
  hours: string
  navItems: { label: string; href: string }[]
  ctaLabel: string
  ctaHref: string
  footerAbout: string
}

const ydgBranding: YDGBranding = {
  logoText: 'YourDeal.Guru',
  tagline: 'Your Personal Deal Guru',
  phone: '(916) 760-2754',
  email: 'rick@yourdeal.guru',
  hours: 'Mon-Sat 8AM-8PM',
  navItems: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'How It Works', href: '/how-it-works' },
    { label: 'Reviews', href: '/reviews' },
    { label: 'About', href: '/about' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Contact', href: '/contact' },
    { label: 'Blog', href: '/posts' },
  ],
  ctaLabel: 'Call Rick',
  ctaHref: 'tel:+19167602754',
  footerAbout:
    'With over 30 years of experience in automotive sales and finance, Rick Davis helps car buyers get the best deal possible. As your personal advocate, Rick negotiates on your behalf to save you time, money, and stress.',
}

const ydgTenants = new Set(['ydg-1', 'ydg-2'])

export function getYDGBranding(tenantSlug: string): YDGBranding | null {
  if (ydgTenants.has(tenantSlug)) return ydgBranding
  return null
}

export function isYDGTenant(tenantSlug: string): boolean {
  return ydgTenants.has(tenantSlug)
}
