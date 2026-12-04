// Client quotations, one entry per URL: /quotation/<slug>.
// Each entry picks a theme; the theme decides how the page looks for that kind of client.
// After changing an entry, regenerate its PDF:  npm run build && npm start, then npm run quotation:pdf -- <slug>

export type Quotation = {
  theme: 'jewellery';
  client: string;
  ref: string;
  date: string;
  validUntil: string;
  headline: string;
  intro: string;
  items: {
    name: string;
    summary: string;
    price: string;
    unit: string;
    groups: { title: string; lines: string[] }[];
  }[];
  payment: { percent: number; amount: string; when: string }[];
  paymentNote: string;
  timeline: string;
  yours: { what: string; detail: string }[];
};

export const quotations: Record<string, Quotation> = {
  jewellery: {
    theme: 'jewellery',
    client: 'your jewellery store',
    ref: 'Q-2612-01',
    date: '4 December 2026',
    validUntil: '19 December 2026',
    headline: 'An online showroom for your jewellery, and the ads that fill it.',
    intro:
      'A full store your customers can browse, order and pay on, with a dashboard for you and an account for every buyer. Then Instagram and Facebook ads, looked after every month, to bring the right people in.',
    items: [
      {
        name: 'The online store and its two dashboards',
        summary: 'Built once, yours to keep.',
        price: '2,00,000',
        unit: 'one-time',
        groups: [
          {
            title: 'The store your customers see',
            lines: [
              'Designed around your brand, made for the phone first',
              'Home, collections, product, cart, checkout and policy pages',
              'Search, and filters by category and price',
              'UPI, cards, net banking and cash on delivery',
              'WhatsApp button on every piece',
            ],
          },
          {
            title: 'Admin dashboard, for you',
            lines: [
              'Add and edit pieces, prices, photos and stock',
              'Every order from payment to dispatch, with invoices',
              'Coupons and offers',
              'Customer list with order history',
              'Sales reports by day, month and piece',
            ],
          },
          {
            title: 'Customer dashboard, for your buyers',
            lines: [
              'Sign in with phone number or email',
              'Orders and delivery tracking',
              'Saved addresses and wishlist',
              'Invoices to download',
              'Return and exchange requests',
            ],
          },
          {
            title: 'Also included',
            lines: [
              'Up to 50 pieces added for you from your photos and details',
              'Order emails to you and to the customer',
              'Basic Google search setup',
              'Two rounds of design changes and a walkthrough',
              '30 days of support after launch',
            ],
          },
        ],
      },
      {
        name: 'Instagram and Facebook ads',
        summary: 'Run and looked after every month.',
        price: '25,000',
        unit: 'a month',
        groups: [
          {
            title: 'Set up once',
            lines: [
              'Ad account, Meta Pixel and product catalogue',
              'Audiences by city, age and interest',
            ],
          },
          {
            title: 'Every month',
            lines: [
              'Campaigns planned and run on both platforms',
              'Up to 12 ad creatives from your photos and videos',
              'Checked and adjusted every week',
            ],
          },
          {
            title: 'So you know what it did',
            lines: [
              'A one-page report every fortnight: spend, reach, orders',
              'Month to month, no lock-in. Stop with 15 days of notice',
            ],
          },
        ],
      },
    ],
    payment: [
      { percent: 40, amount: '80,000', when: 'to begin' },
      { percent: 30, amount: '60,000', when: 'when you approve the store design' },
      { percent: 30, amount: '60,000', when: 'before the store goes live' },
    ],
    paymentNote: 'Ads are billed monthly in advance, starting the month the store is live.',
    timeline:
      'Six to eight weeks from the day I have your logo, photos and product details. Ads start once the store is live.',
    yours: [
      { what: 'Domain and hosting', detail: 'Bought and renewed by you. I connect them at no charge.' },
      { what: 'Ad budget', detail: 'Paid by you straight to Meta. ₹20,000 a month or more is a sensible start.' },
      { what: 'Payment gateway and courier fees', detail: 'Charged by those companies on each order.' },
      { what: 'Photos and product details', detail: 'Supplied by you.' },
    ],
  },
};
