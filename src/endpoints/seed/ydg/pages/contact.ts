import { heading, paragraph, richText } from '../shared/richtext'

export const contactPage = (contactFormId: string) => ({
  slug: 'contact',
  title: 'Contact',
  _status: 'published' as const,
  hero: {
    type: 'lowImpact' as const,
    richText: richText([
      heading('Contact Rick', 'h1'),
      paragraph('Ready to get started? Reach out for your free consultation.'),
    ]),
  },
  layout: [
    {
      blockType: 'content',
      blockName: 'Contact Info',
      columns: [
        {
          size: 'half',
          richText: richText([
            heading('Get in Touch', 'h2'),
            paragraph('The quickest way to reach me is by phone. I\'m available Monday through Saturday, 8 AM to 8 PM Pacific Time.'),
            heading('Phone', 'h3'),
            paragraph('(916) 760-2754'),
            heading('Email', 'h3'),
            paragraph('rick@yourdeal.guru'),
            heading('Hours', 'h3'),
            paragraph('Monday - Saturday: 8:00 AM - 8:00 PM PST'),
            paragraph('Sunday: By appointment'),
          ]),
        },
        {
          size: 'half',
          richText: richText([
            heading('What to Expect', 'h2'),
            paragraph('When you contact me, here\'s what happens:'),
            paragraph('1. We\'ll have a brief conversation about what you\'re looking for.'),
            paragraph('2. I\'ll give you honest advice about the current market.'),
            paragraph('3. If my services are a good fit, I\'ll recommend the right package.'),
            paragraph('4. No pressure, no obligation — just straight talk about cars.'),
          ]),
        },
      ],
    },
    {
      blockType: 'formBlock',
      blockName: 'Contact Form',
      form: contactFormId,
      enableIntro: true,
      introContent: richText([
        heading('Send a Message', 'h3'),
        paragraph('Fill out the form below and I\'ll get back to you within 24 hours.'),
      ]),
    },
  ],
  meta: {
    title: 'Contact - YourDeal.Guru',
    description:
      'Contact Rick Davis for a free car buying consultation. Call (916) 760-2754 or send a message online.',
  },
})
