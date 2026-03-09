import { heading, paragraph, bulletList, richText } from '../shared/richtext'

export const servicesPage = () => ({
  slug: 'services',
  title: 'Services',
  _status: 'published' as const,
  hero: {
    type: 'lowImpact' as const,
    richText: richText([
      heading('Our Services', 'h1'),
      paragraph('Comprehensive car buying assistance from a 30+ year industry veteran.'),
    ]),
  },
  layout: [
    {
      blockType: 'cardGrid',
      blockName: 'Service Details',
      style: 'serviceCards',
      columns: '2',
      backgroundColor: 'white',
      cards: [
        {
          icon: '🚗',
          title: 'New Car Buying Service',
          description: richText([
            paragraph(
              "I handle the entire new car buying process for you. From researching the best deals to negotiating the final price, I ensure you pay the lowest possible price.",
            ),
            heading('What\'s Included:', 'h4'),
            bulletList([
              'Vehicle research and recommendations',
              'Dealer cost analysis (invoice, holdback, incentives)',
              'Price negotiation with multiple dealers',
              'Finance rate shopping',
              'Trade-in value maximization',
              'Final paperwork review',
            ]),
          ]),
          enableLink: true,
          linkUrl: '/contact',
          linkLabel: 'Get Started — $499',
        },
        {
          icon: '🔑',
          title: 'Used Car Buying Service',
          description: richText([
            paragraph(
              'Finding a quality used car is tricky. I help you locate the right vehicle, verify its condition and history, and negotiate a fair price.',
            ),
            heading('What\'s Included:', 'h4'),
            bulletList([
              'Vehicle search based on your criteria',
              'Vehicle history report analysis',
              'Pre-purchase inspection coordination',
              'Market value assessment',
              'Price negotiation',
              'Paperwork review',
            ]),
          ]),
          enableLink: true,
          linkUrl: '/contact',
          linkLabel: 'Get Started — $399',
        },
        {
          icon: '💰',
          title: 'Trade-In Maximizer',
          description: richText([
            paragraph(
              "Don't leave money on the table with your trade-in. I'll help you get top dollar by understanding the true wholesale and retail value of your vehicle.",
            ),
            heading('What\'s Included:', 'h4'),
            bulletList([
              'Current market value analysis',
              'Vehicle presentation tips',
              'Multi-dealer trade-in bidding',
              'Timing strategy for best value',
            ]),
          ]),
          enableLink: true,
          linkUrl: '/contact',
          linkLabel: 'Get Started — $199',
        },
        {
          icon: '📋',
          title: 'Lease Consultation',
          description: richText([
            paragraph(
              'Leasing can be confusing. I break down the numbers, compare lease vs. buy options, and negotiate the best lease terms available.',
            ),
            heading('What\'s Included:', 'h4'),
            bulletList([
              'Lease vs. buy analysis',
              'Money factor and residual negotiation',
              'Multiple dealer lease quotes',
              'End-of-lease options review',
            ]),
          ]),
          enableLink: true,
          linkUrl: '/contact',
          linkLabel: 'Get Started — $349',
        },
      ],
    },
    {
      blockType: 'cta',
      blockName: 'CTA',
      richText: richText([
        heading('Not Sure Which Service You Need?', 'h3'),
        paragraph('Call Rick for a free consultation. We\'ll figure out the best plan for your situation.'),
      ]),
      links: [
        {
          link: {
            type: 'custom' as const,
            appearance: 'default',
            label: 'Contact Rick',
            url: '/contact',
          },
        },
      ],
    },
  ],
  meta: {
    title: 'Services - YourDeal.Guru',
    description:
      'Professional car buying services including new car negotiation, used car buying assistance, trade-in maximization, and lease consultation.',
  },
})
