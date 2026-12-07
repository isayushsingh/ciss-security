import type { Metadata } from 'next';
import HomePage from '@/components/HomePage';
import { dictionaries } from '@/i18n/dictionaries';

const { meta } = dictionaries.hi;

export const metadata: Metadata = {
  title: { absolute: meta.title },
  description: meta.description,
  alternates: {
    canonical: '/hi',
    languages: { 'en-IN': '/', 'hi-IN': '/hi', 'x-default': '/' },
  },
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: '/hi',
    siteName: 'CISS Kanpur',
    images: [{ url: '/assets/header.jpg', width: 1024, height: 576, alt: 'CISS Security Guards' }],
    locale: 'hi_IN',
    type: 'website',
  },
};

export default function HindiHome() {
  return <HomePage lang="hi" />;
}
