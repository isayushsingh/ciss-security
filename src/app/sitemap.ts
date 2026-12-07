import { MetadataRoute } from 'next';

const baseUrl = 'https://cisskanpur.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { 'en-IN': baseUrl, 'hi-IN': `${baseUrl}/hi` };

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
      alternates: { languages },
    },
    {
      url: `${baseUrl}/hi`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: { languages },
    },
  ];
}
