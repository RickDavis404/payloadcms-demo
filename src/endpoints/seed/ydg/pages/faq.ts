import { heading, paragraph, richText } from '../shared/richtext'

export const faqPage = () => ({
  slug: 'faq',
  title: 'FAQ',
  _status: 'published' as const,
  hero: {
    type: 'lowImpact' as const,
    richText: richText([
      heading('Frequently Asked Questions', 'h1'),
      paragraph('Everything you need to know about our car buying service.'),
    ]),
  },
  layout: [
    {
      blockType: 'faq',
      blockName: 'FAQ Items',
      backgroundColor: 'white',
      introContent: richText([
        heading('Common Questions', 'h2'),
      ]),
      items: [
        {
          question: 'How much do your services cost?',
          answer: richText([
            paragraph(
              'Our services range from $199 for a Trade-In Maximizer to $499 for a full New Car Buying Service. Most clients save 5-10x the cost of our fee on their vehicle purchase. A free consultation is always available to discuss which service is right for you.',
            ),
          ]),
        },
        {
          question: 'How much money will I save?',
          answer: richText([
            paragraph(
              'On average, our clients save $3,500 on their vehicle purchase. Some save significantly more. We\'ve had clients save over $7,000 on luxury vehicles. Your savings depend on the vehicle, market conditions, and dealer competition in your area.',
            ),
          ]),
        },
        {
          question: 'Do I have to use a specific dealership?',
          answer: richText([
            paragraph(
              'Absolutely not. I work with all dealerships and am not affiliated with any particular one. I negotiate with multiple dealers to find you the best price, regardless of brand or location.',
            ),
          ]),
        },
        {
          question: 'How long does the process take?',
          answer: richText([
            paragraph(
              'Most deals are completed within 3-7 days from our initial consultation. However, the timeline can vary depending on the specific vehicle you\'re looking for and current market availability.',
            ),
          ]),
        },
        {
          question: 'Do you only work with Sacramento-area clients?',
          answer: richText([
            paragraph(
              'While I\'m based in Sacramento, I work with clients throughout California and can assist with purchases in other states as well. Most of my work is done remotely via phone and email.',
            ),
          ]),
        },
        {
          question: 'What makes you different from other car buying services?',
          answer: richText([
            paragraph(
              'Unlike brokers who work for dealers, I work exclusively for you. I spent 30+ years working IN dealerships, so I know exactly how they price, negotiate, and structure deals. This inside knowledge gives my clients a significant advantage.',
            ),
          ]),
        },
        {
          question: 'Can you help me with financing?',
          answer: richText([
            paragraph(
              'Yes! I review all financing offers and help you shop for the best rates. I\'ll also explain which add-ons (extended warranties, GAP insurance, etc.) are worth buying and which are overpriced.',
            ),
          ]),
        },
        {
          question: 'What if I already have a deal on the table?',
          answer: richText([
            paragraph(
              'I can review any existing offer or deal you\'ve been quoted. I\'ll tell you if it\'s fair and identify areas where the price can be improved. Often I can save clients thousands even on deals they thought were good.',
            ),
          ]),
        },
        {
          question: 'Do you charge if you can\'t save me money?',
          answer: richText([
            paragraph(
              'If after our initial consultation I don\'t believe I can save you a meaningful amount, I\'ll tell you upfront and not charge you. My reputation depends on delivering real value to every client.',
            ),
          ]),
        },
        {
          question: 'How do I get started?',
          answer: richText([
            paragraph(
              'Simply call me at (916) 760-2754 or use the contact form on this website. The initial consultation is completely free with no obligation. We\'ll discuss your needs and I\'ll recommend the best approach.',
            ),
          ]),
        },
      ],
    },
    {
      blockType: 'cta',
      blockName: 'CTA',
      richText: richText([
        heading('Still Have Questions?', 'h3'),
        paragraph('Give Rick a call — he\'s happy to answer any questions.'),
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
    title: 'FAQ - YourDeal.Guru',
    description:
      'Frequently asked questions about our car buying advisory service, pricing, process, and what to expect.',
  },
})
