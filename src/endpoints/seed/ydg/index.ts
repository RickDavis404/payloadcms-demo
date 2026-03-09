import type { Payload, File } from 'payload'
import { homePage } from './pages/home'
import { servicesPage } from './pages/services'
import { howItWorksPage } from './pages/how-it-works'
import { reviewsPage } from './pages/reviews'
import { aboutPage } from './pages/about'
import { faqPage } from './pages/faq'
import { contactPage } from './pages/contact'

async function fetchFileByURL(url: string): Promise<File> {
  const res = await fetch(url, { credentials: 'include', method: 'GET' })
  if (!res.ok) throw new Error(`Failed to fetch file from ${url}, status: ${res.status}`)
  const data = await res.arrayBuffer()
  const name = url.split('/').pop() || `file-${Date.now()}`
  const ext = name.split('.').pop() || 'png'
  return {
    name,
    data: Buffer.from(data),
    mimetype: `image/${ext === 'jpg' ? 'jpeg' : ext}`,
    size: data.byteLength,
  }
}

export async function seedYDG(payload: Payload): Promise<void> {
  payload.logger.info('— Seeding YDG tenants...')

  const [ydg1, ydg2] = await Promise.all([
    payload.create({
      collection: 'tenants',
      data: {
        name: 'YourDeal.Guru',
        slug: 'ydg-1',
        domain: 'ydg-1.localhost',
        allowPublicRead: true,
      },
    }),
    payload.create({
      collection: 'tenants',
      data: {
        name: 'YourDeal.Guru Alt',
        slug: 'ydg-2',
        domain: 'ydg-2.localhost',
        allowPublicRead: true,
      },
    }),
  ])

  payload.logger.info('— Seeding YDG users...')

  await Promise.all([
    payload.create({
      collection: 'users',
      data: {
        email: 'ydg1@yourdeal.guru',
        password: 'demo',
        tenants: [{ tenant: ydg1.id }],
      },
    }),
    payload.create({
      collection: 'users',
      data: {
        email: 'ydg2@yourdeal.guru',
        password: 'demo',
        tenants: [{ tenant: ydg2.id }],
      },
    }),
  ])

  payload.logger.info('— Fetching YDG media...')

  let rickImageDoc: any
  try {
    const rickFile = await fetchFileByURL('https://yourdeal.guru/images/rick-now.png')
    rickImageDoc = await payload.create({
      collection: 'media',
      data: { alt: 'Rick Davis - Your Personal Deal Guru' },
      file: rickFile,
    })
  } catch (err) {
    payload.logger.warn('Failed to fetch Rick image, using placeholder hero image')
    // Fetch a fallback image
    const fallbackFile = await fetchFileByURL(
      'https://raw.githubusercontent.com/payloadcms/payload/refs/heads/main/templates/website/src/endpoints/seed/image-hero1.webp',
    )
    rickImageDoc = await payload.create({
      collection: 'media',
      data: { alt: 'Rick Davis - Your Personal Deal Guru' },
      file: fallbackFile,
    })
  }

  payload.logger.info('— Creating contact form...')

  const contactForm = await payload.create({
    collection: 'forms',
    depth: 0,
    data: {
      title: 'Contact Form',
      submitButtonLabel: 'Send Message',
      confirmationType: 'message',
      confirmationMessage: {
        root: {
          type: 'root',
          children: [
            {
              type: 'heading',
              children: [
                { type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text: 'Thank you for reaching out! Rick will get back to you within 24 hours.', version: 1 },
              ],
              direction: 'ltr',
              format: '',
              indent: 0,
              tag: 'h2',
              version: 1,
            },
          ],
          direction: 'ltr',
          format: '',
          indent: 0,
          version: 1,
        },
      },
      fields: [
        { name: 'full-name', blockName: 'full-name', blockType: 'text', label: 'Full Name', required: true, width: 100 },
        { name: 'email', blockName: 'email', blockType: 'email', label: 'Email', required: true, width: 100 },
        { name: 'phone', blockName: 'phone', blockType: 'number', label: 'Phone', required: false, width: 100 },
        { name: 'message', blockName: 'message', blockType: 'textarea', label: 'Message', required: true, width: 100 },
      ],
    },
  })

  payload.logger.info('— Seeding YDG pages...')

  for (const tenant of [ydg1, ydg2]) {
    payload.logger.info(`  — Creating pages for ${tenant.slug}...`)

    // Create pages sequentially for consistent ordering
    await payload.create({
      collection: 'pages',
      depth: 0,
      context: { disableRevalidate: true },
      data: {
        ...homePage(rickImageDoc.id),
        tenant: tenant.id,
      } as any,
    })

    await payload.create({
      collection: 'pages',
      depth: 0,
      context: { disableRevalidate: true },
      data: {
        ...servicesPage(),
        tenant: tenant.id,
      } as any,
    })

    await payload.create({
      collection: 'pages',
      depth: 0,
      context: { disableRevalidate: true },
      data: {
        ...howItWorksPage(),
        tenant: tenant.id,
      } as any,
    })

    await payload.create({
      collection: 'pages',
      depth: 0,
      context: { disableRevalidate: true },
      data: {
        ...reviewsPage(),
        tenant: tenant.id,
      } as any,
    })

    await payload.create({
      collection: 'pages',
      depth: 0,
      context: { disableRevalidate: true },
      data: {
        ...aboutPage(rickImageDoc.id),
        tenant: tenant.id,
      } as any,
    })

    await payload.create({
      collection: 'pages',
      depth: 0,
      context: { disableRevalidate: true },
      data: {
        ...faqPage(),
        tenant: tenant.id,
      } as any,
    })

    await payload.create({
      collection: 'pages',
      depth: 0,
      context: { disableRevalidate: true },
      data: {
        ...contactPage(contactForm.id),
        tenant: tenant.id,
      } as any,
    })
  }

  payload.logger.info('— YDG seeding complete!')
}
