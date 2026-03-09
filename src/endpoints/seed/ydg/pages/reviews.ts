import { heading, paragraph, richText } from '../shared/richtext'

export const reviewsPage = () => ({
  slug: 'reviews',
  title: 'Reviews',
  _status: 'published' as const,
  hero: {
    type: 'lowImpact' as const,
    richText: richText([
      heading('Client Reviews', 'h1'),
      paragraph('See what our clients have to say about their experience.'),
    ]),
  },
  layout: [
    {
      blockType: 'statsBar',
      blockName: 'Review Stats',
      stats: [
        { value: '5.0', label: 'Average Rating' },
        { value: '50+', label: 'Reviews' },
        { value: '100%', label: '5-Star Reviews' },
      ],
      backgroundColor: 'gold',
    },
    {
      blockType: 'testimonials',
      blockName: 'All Reviews',
      layout: 'list',
      backgroundColor: 'white',
      reviews: [
        {
          rating: 5,
          quote:
            'Rick saved us over $4,000 on our new Tahoe. He knew the exact dealer cost and incentives. The process was completely hassle-free.',
          author: 'Mike T.',
          date: 'January 2024',
          reply: 'Thank you Mike! It was great working with you and your family. Enjoy the Tahoe!',
        },
        {
          rating: 5,
          quote:
            'I was dreading buying a car but Rick made it painless. He handled everything and I got a better deal than I imagined possible.',
          author: 'Sarah L.',
          date: 'December 2023',
          reply: "So glad I could help, Sarah! That's exactly what I'm here for.",
        },
        {
          rating: 5,
          quote:
            "Third time using Rick's services. He consistently gets me better deals than I could ever get on my own. A true professional.",
          author: 'David R.',
          date: 'November 2023',
        },
        {
          rating: 5,
          quote:
            'As a single woman buying a car, I felt like dealerships always tried to take advantage. Rick leveled the playing field completely.',
          author: 'Jennifer M.',
          date: 'November 2023',
          reply: "Jennifer, I'm happy to have helped! Nobody should feel taken advantage of in a car deal.",
        },
        {
          rating: 5,
          quote:
            "My son was buying his first car. Rick made sure he didn't get ripped off on financing. Saved him from a terrible interest rate.",
          author: 'Robert K.',
          date: 'October 2023',
        },
        {
          rating: 5,
          quote:
            'I thought I could negotiate well, but Rick got the price $2,800 lower than my best offer. His insider knowledge is invaluable.',
          author: 'Tom W.',
          date: 'October 2023',
        },
        {
          rating: 5,
          quote:
            'Rick helped us understand the true cost of leasing vs buying. We ended up saving significantly on our monthly payment.',
          author: 'Linda & Jim P.',
          date: 'September 2023',
          reply: "Great decision on the lease, you two! The numbers really worked in your favor.",
        },
        {
          rating: 5,
          quote:
            'Found a used truck online and Rick helped me verify its history, negotiate the price, and avoid a potential lemon. Money well spent!',
          author: 'Chris B.',
          date: 'September 2023',
        },
        {
          rating: 5,
          quote:
            "I've purchased 5 vehicles with Rick's help over the years. He's saved me over $15,000 total. That's real money.",
          author: 'George S.',
          date: 'August 2023',
        },
        {
          rating: 5,
          quote:
            "Rick caught errors in our financing paperwork that would have cost us $1,200. His attention to detail is unmatched.",
          author: 'Amanda H.',
          date: 'August 2023',
          reply: "That's what the paperwork review is all about! Glad we caught that, Amanda.",
        },
        {
          rating: 5,
          quote:
            'We were relocating and needed a car quickly. Rick found us the exact vehicle we wanted and had the deal done in 2 days.',
          author: 'Steven & Maria G.',
          date: 'July 2023',
        },
        {
          rating: 5,
          quote:
            'Best $499 I ever spent. Rick saved me $5,200 on a new F-150. Do the math — that\'s a 10x return on investment.',
          author: 'Paul D.',
          date: 'July 2023',
          reply: "Paul, that's exactly the kind of ROI I love to deliver! Enjoy the truck!",
        },
      ],
    },
  ],
  meta: {
    title: 'Reviews - YourDeal.Guru',
    description:
      'Read real reviews from satisfied clients who saved thousands on their vehicle purchases with Rick Davis.',
  },
})
