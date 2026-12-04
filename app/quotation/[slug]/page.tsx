import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { quotations } from '@/lib/quotations';
import JewelleryQuote from '../_jewellery/JewelleryQuote';

// /quotation/<slug>: one landing page per client quotation, styled for that client's trade.
// Not linked from the site and not indexed; the link is sent to the client directly.

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(quotations).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const q = quotations[params.slug];
  if (!q) return {};
  return {
    title: `Quotation for ${q.client} | Akshat Kumar Singh`,
    description: q.headline,
    robots: { index: false, follow: false },
  };
}

export default function QuotationPage({ params }: { params: { slug: string } }) {
  const q = quotations[params.slug];
  if (!q) notFound();
  return <JewelleryQuote q={q} slug={params.slug} />;
}
