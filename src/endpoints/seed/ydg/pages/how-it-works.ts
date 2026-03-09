import { heading, paragraph, richText } from '../shared/richtext'

export const howItWorksPage = () => ({
  slug: 'how-it-works',
  title: 'How It Works',
  _status: 'published' as const,
  hero: {
    type: 'lowImpact' as const,
    richText: richText([
      heading('How It Works', 'h1'),
      paragraph('A simple, proven process that saves you time, money, and stress.'),
    ]),
  },
  layout: [
    {
      blockType: 'cardGrid',
      blockName: 'Process Steps',
      introContent: richText([
        heading('The Process', 'h2'),
        paragraph('From first call to driving away, here\'s how I help you get the best deal.'),
      ]),
      style: 'numberedSteps',
      columns: '2',
      backgroundColor: 'white',
      cards: [
        {
          number: 1,
          title: 'Free Consultation',
          description: richText([
            paragraph(
              'We start with a phone call to discuss what you\'re looking for — make, model, features, budget, timeline. I\'ll give you honest advice about the current market and what to expect.',
            ),
          ]),
        },
        {
          number: 2,
          title: 'Research & Strategy',
          description: richText([
            paragraph(
              'I research current dealer inventory, incentives, holdbacks, and recent transaction prices in your area. I develop a negotiation strategy based on real data — not guesswork.',
            ),
          ]),
        },
        {
          number: 3,
          title: 'Dealer Negotiations',
          description: richText([
            paragraph(
              'I contact multiple dealers on your behalf, negotiate pricing, and pit them against each other. Because I speak their language, I typically get prices below what customers can achieve on their own.',
            ),
          ]),
        },
        {
          number: 4,
          title: 'Finance Review',
          description: richText([
            paragraph(
              'Before you sign anything, I review all the financing terms, extended warranties, and add-ons. I\'ll tell you exactly what\'s worth buying and what\'s overpriced.',
            ),
          ]),
        },
        {
          number: 5,
          title: 'Paperwork Check',
          description: richText([
            paragraph(
              'I review the final paperwork to make sure the numbers match what was agreed upon. No hidden fees, no surprises.',
            ),
          ]),
        },
        {
          number: 6,
          title: 'Drive Away Happy',
          description: richText([
            paragraph(
              'You pick up your vehicle knowing you got the best possible deal. If any issues arise after delivery, I\'m still just a phone call away.',
            ),
          ]),
        },
      ],
    },
    {
      blockType: 'statsBar',
      blockName: 'Results',
      stats: [
        { value: '$3,500', label: 'Average Savings' },
        { value: '10+ hrs', label: 'Time Saved' },
        { value: '100%', label: 'Satisfaction Rate' },
      ],
      backgroundColor: 'gold',
    },
    {
      blockType: 'cta',
      blockName: 'CTA',
      richText: richText([
        heading('Ready to Get Started?', 'h3'),
        paragraph('Your free consultation is just a phone call away.'),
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
    title: 'How It Works - YourDeal.Guru',
    description:
      'Learn about our simple 6-step process for getting you the best deal on your next vehicle.',
  },
})
