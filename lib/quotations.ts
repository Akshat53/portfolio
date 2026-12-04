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
    includes: string[];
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
      'A store where customers can browse every piece, order and pay from their phone. Then Instagram and Facebook ads, looked after every month, to bring the right people in.',
    items: [
      {
        name: 'The online store',
        summary: 'Built once, yours to keep.',
        price: '75,000',
        unit: 'one-time',
        includes: [
          'Designed around your brand, made for the phone first',
          'Home, collections, product, cart, checkout, about, contact and policy pages',
          'Up to 50 pieces added for you from your photos and details',
          'UPI, cards, net banking and cash on delivery',
          'WhatsApp button on every piece',
          'Admin panel to add pieces, change prices and stock, and see orders',
          'Order emails to you and to the customer',
          'Basic Google search setup',
          'Two rounds of design changes, a walkthrough, and 30 days of support after launch',
        ],
      },
      {
        name: 'Instagram and Facebook ads',
        summary: 'Run and looked after every month.',
        price: '15,000',
        unit: 'a month',
        includes: [
          'Ad account, Meta Pixel and product catalogue set up',
          'Campaigns planned and run on both platforms',
          'Up to 8 ad creatives a month from your photos and videos',
          'Targeting by city, age and interest',
          'Checked and adjusted every week',
          'A one-page report each month: spend, reach, orders',
          'Month to month, no lock-in. Stop with 15 days of notice',
        ],
      },
    ],
    payment: [
      { percent: 50, amount: '37,500', when: 'to begin' },
      { percent: 30, amount: '22,500', when: 'when you approve the design' },
      { percent: 20, amount: '15,000', when: 'before the store goes live' },
    ],
    paymentNote: 'Ads are billed monthly in advance, starting the month the store is live.',
    timeline:
      'Three to four weeks from the day I have your logo, photos and product details. Ads start once the store is live.',
    yours: [
      { what: 'Domain and hosting', detail: 'Bought and renewed by you. I connect them at no charge.' },
      { what: 'Ad budget', detail: 'Paid by you straight to Meta. ₹15,000 a month or more is a sensible start.' },
      { what: 'Payment gateway and courier fees', detail: 'Charged by those companies on each order.' },
      { what: 'Photos and product details', detail: 'Supplied by you.' },
    ],
  },
};
