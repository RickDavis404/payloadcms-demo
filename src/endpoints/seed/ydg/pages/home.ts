import { heading, paragraph, richText } from '../shared/richtext'

export const homePage = (rickImageId: string) => ({
  slug: 'home',
  title: 'Home',
  _status: 'published' as const,
  hero: {
    type: 'highImpact' as const,
    richText: richText([
      heading('Expert Car Buying Assistance', 'h1'),
      paragraph(
        "Don't navigate the car buying process alone. Let a 30+ year automotive industry veteran negotiate the best deal for you.",
      ),
    ]),
    links: [
      {
        link: {
          type: 'custom' as const,
          appearance: 'default',
          label: 'Get Started',
          url: '/services',
        },
      },
      {
        link: {
          type: 'custom' as const,
          appearance: 'outline',
          label: 'Call Rick',
          url: 'tel:+19167602754',
        },
      },
    ],
    media: rickImageId,
  },
  layout: [
    // Stats Bar
    {
      blockType: 'statsBar',
      blockName: 'Stats',
      stats: [
        { value: '30+', label: 'Years Experience' },
        { value: '1,000+', label: 'Happy Clients' },
        { value: '$3,500', label: 'Avg. Savings' },
        { value: '5.0', label: 'Google Rating' },
      ],
      backgroundColor: 'gold',
    },
    // Services Cards
    {
      blockType: 'cardGrid',
      blockName: 'Services Overview',
      introContent: richText([
        heading('Our Services', 'h2'),
        paragraph('Comprehensive car buying assistance tailored to your needs.'),
      ]),
      style: 'serviceCards',
      columns: '3',
      backgroundColor: 'white',
      cards: [
        {
          icon: '🚗',
          title: 'New Car Buying',
          description: richText([
            paragraph(
              'Let me negotiate the best price on your new vehicle. I know the dealer costs, holdbacks, and incentives.',
            ),
          ]),
          enableLink: true,
          linkUrl: '/services',
          linkLabel: 'Learn More',
        },
        {
          icon: '🔑',
          title: 'Used Car Buying',
          description: richText([
            paragraph(
              'I help you find quality pre-owned vehicles, verify history, and negotiate fair pricing.',
            ),
          ]),
          enableLink: true,
          linkUrl: '/services',
          linkLabel: 'Learn More',
        },
        {
          icon: '💰',
          title: 'Trade-In Assistance',
          description: richText([
            paragraph(
              "Get top dollar for your trade-in. I'll help you understand your vehicle's true market value.",
            ),
          ]),
          enableLink: true,
          linkUrl: '/services',
          linkLabel: 'Learn More',
        },
      ],
    },
    // How It Works Steps
    {
      blockType: 'cardGrid',
      blockName: 'How It Works',
      introContent: richText([
        heading('How It Works', 'h2'),
        paragraph('A simple 4-step process to get you the best deal.'),
      ]),
      style: 'numberedSteps',
      columns: '4',
      backgroundColor: 'lightGray',
      cards: [
        {
          number: 1,
          title: 'Free Consultation',
          description: richText([paragraph('Tell me what you\'re looking for and your budget.')]),
        },
        {
          number: 2,
          title: 'Research & Locate',
          description: richText([paragraph('I find the right vehicle and identify the best deals.')]),
        },
        {
          number: 3,
          title: 'Negotiate',
          description: richText([paragraph('I negotiate with dealers to get the lowest price possible.')]),
        },
        {
          number: 4,
          title: 'Close the Deal',
          description: richText([paragraph('Review paperwork and drive away with confidence.')]),
        },
      ],
    },
    // Testimonials
    {
      blockType: 'testimonials',
      blockName: 'Featured Reviews',
      introContent: richText([
        heading('What Our Clients Say', 'h2'),
        paragraph('Real reviews from satisfied customers.'),
      ]),
      layout: 'grid',
      backgroundColor: 'white',
      reviews: [
        {
          rating: 5,
          quote:
            'Rick saved us over $4,000 on our new SUV. His knowledge of dealer pricing is incredible. Worth every penny!',
          author: 'Mike T.',
          date: 'January 2024',
        },
        {
          rating: 5,
          quote:
            "I was dreading buying a car but Rick made it painless. He handled everything and I got a great deal. Can't recommend him enough!",
          author: 'Sarah L.',
          date: 'December 2023',
        },
        {
          rating: 5,
          quote:
            'Third time using Rick\'s services. He consistently gets me better deals than I could ever get on my own. A true professional.',
          author: 'David R.',
          date: 'November 2023',
        },
      ],
    },
    // Profile Section
    {
      blockType: 'profileSection',
      blockName: 'About Rick',
      image: rickImageId,
      imageShape: 'circle',
      layout: 'imageLeft',
      backgroundColor: 'lightGray',
      content: richText([
        heading('Meet Rick Davis', 'h2'),
        paragraph(
          'With over 30 years in the automotive industry, Rick Davis has helped thousands of buyers get the best deal possible. As a former dealership finance manager and sales director, Rick knows every trick in the book — and now he uses that knowledge to help YOU.',
        ),
        paragraph(
          "Whether you're buying new or used, Rick's expertise in dealer pricing, financing, and negotiation ensures you never overpay.",
        ),
      ]),
      quote: "My job is to make sure you get the best deal possible. I've sat on the other side of the desk for 30 years — now I'm on yours.",
    },
    // CTA
    {
      blockType: 'cta',
      blockName: 'CTA',
      richText: richText([
        heading('Ready to Save on Your Next Vehicle?', 'h3'),
        paragraph('Call Rick today for a free consultation. No obligation, no pressure.'),
      ]),
      links: [
        {
          link: {
            type: 'custom' as const,
            appearance: 'default',
            label: 'Get Started',
            url: '/contact',
          },
        },
      ],
    },
  ],
  meta: {
    title: 'YourDeal.Guru - Expert Car Buying Assistance',
    description:
      "Don't navigate the car buying process alone. Let a 30+ year automotive industry veteran negotiate the best deal for you.",
    image: rickImageId,
  },
})
