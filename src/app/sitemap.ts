import { MetadataRoute } from 'next';
import { SITE_URL } from '@/i18n/config';

// Photos listed for Google Images ("security guards Kanpur" image results).
const IMAGES = [
  '/assets/header.jpg',
  '/gallery/13.png',
  '/gallery/18.png',
  '/gallery/19.png',
  '/gallery/2.png',
  '/gallery/5.png',
  '/gallery/9.png',
  '/gallery/11.png',
  '/gallery/16.png',
].map((path) => `${SITE_URL}${path}`);

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { 'en-IN': SITE_URL, 'hi-IN': `${SITE_URL}/hi` };

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
      alternates: { languages },
      images: IMAGES,
    },
    {
      url: `${SITE_URL}/hi`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: { languages },
      images: IMAGES,
    },
  ];
}
