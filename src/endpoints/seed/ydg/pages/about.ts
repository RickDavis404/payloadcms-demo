import { heading, paragraph, richText } from '../shared/richtext'

export const aboutPage = (rickImageId: string) => ({
  slug: 'about',
  title: 'About',
  _status: 'published' as const,
  hero: {
    type: 'lowImpact' as const,
    richText: richText([
      heading('About Rick Davis', 'h1'),
      paragraph('30+ years of automotive industry experience, now working for you.'),
    ]),
  },
  layout: [
    {
      blockType: 'profileSection',
      blockName: 'Rick\'s Story',
      image: rickImageId,
      imageShape: 'circle',
      layout: 'imageLeft',
      backgroundColor: 'white',
      content: richText([
        heading('From the Other Side of the Desk', 'h2'),
        paragraph(
          'For over 30 years, I worked in the automotive industry — as a salesperson, finance manager, sales director, and general manager at dealerships across California. I\'ve seen every negotiation tactic, every financing trick, and every way dealers maximize their profit.',
        ),
        paragraph(
          'Now I use that same insider knowledge to help car buyers like you. When I negotiate on your behalf, dealers know they\'re dealing with a pro. They can\'t use the same tricks they use on regular customers, because I know every single one of them.',
        ),
      ]),
      quote: 'I\'ve sat on the other side of the desk for 30 years. Now I\'m on yours.',
    },
    {
      blockType: 'content',
      blockName: 'Experience',
      columns: [
        {
          size: 'full',
          richText: richText([
            heading('My Background', 'h2'),
            paragraph(
              'I started in the car business in 1990 as a salesperson. Over the next three decades, I worked my way up through every position in the dealership — finance manager, sales director, and eventually general manager. I\'ve worked with every major brand and know the ins and outs of how dealerships operate.',
            ),
            paragraph(
              'In 2018, I decided to take everything I\'d learned and use it to help consumers instead of dealerships. Since then, I\'ve helped over 1,000 clients save an average of $3,500 on their vehicle purchases.',
            ),
          ]),
        },
      ],
    },
    {
      blockType: 'cardGrid',
      blockName: 'Who Hires Rick',
      introContent: richText([
        heading('Who Hires a Car Buying Advisor?', 'h2'),
        paragraph('My clients come from all walks of life.'),
      ]),
      style: 'infoCards',
      columns: '3',
      backgroundColor: 'lightGray',
      cards: [
        {
          icon: '⏰',
          title: 'Busy Professionals',
          description: richText([
            paragraph(
              'Don\'t have time to spend weekends at dealerships? I handle everything so you don\'t have to.',
            ),
          ]),
        },
        {
          icon: '🎓',
          title: 'First-Time Buyers',
          description: richText([
            paragraph(
              'Navigating your first car purchase? I make sure you don\'t get taken advantage of.',
            ),
          ]),
        },
        {
          icon: '👨‍👩‍👧‍👦',
          title: 'Families',
          description: richText([
            paragraph(
              'Need the right vehicle for your family at the right price? I find the best deals for your budget.',
            ),
          ]),
        },
        {
          icon: '🏢',
          title: 'Business Owners',
          description: richText([
            paragraph(
              'Fleet purchases, company vehicles, or just want to save money? I handle it all.',
            ),
          ]),
        },
        {
          icon: '👵',
          title: 'Seniors',
          description: richText([
            paragraph(
              'Don\'t want the high-pressure dealership experience? I negotiate everything remotely.',
            ),
          ]),
        },
        {
          icon: '🛡️',
          title: 'Anyone Who Wants to Save',
          description: richText([
            paragraph(
              'If you\'re buying a car, my services typically pay for themselves 5-10x over.',
            ),
          ]),
        },
      ],
    },
    {
      blockType: 'cta',
      blockName: 'CTA',
      richText: richText([
        heading('Let\'s Talk About Your Next Vehicle', 'h3'),
        paragraph('Free consultation — no obligation, no pressure.'),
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
    title: 'About Rick Davis - YourDeal.Guru',
    description:
      'With 30+ years in the automotive industry, Rick Davis is your personal car buying advisor. Learn about his background and approach.',
    image: rickImageId,
  },
})
